import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true, 
});

// أولاً: إرفاق الـ Access Token مع كل طلب يخرج للسيرفر
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response, // إذا كان الطلب ناجحاً، مرره كما هو
  async (error) => {
    const originalRequest = error.config;

    // إذا كان الخطأ 401 (غير مصرح) والطلب لم يحاول التجديد من قبل
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const oldRefreshToken = localStorage.getItem('refreshToken');
          // إذا لم يكن هناك Refresh Token، سجل خروج المستخدم
        // طلب Access Token جديد باستخدام الـ Refresh Token (يرسل تلقائياً في الكوكيز)
       
        const res = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/doctors/refresh`,
          {refreshToken: oldRefreshToken},
          { withCredentials: true } // withCredentials 
        );

   const { accessToken, refreshToken } = res.data;

    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);

    api.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;

    originalRequest.headers.Authorization = `Bearer ${accessToken}`;
return api(originalRequest);
      } catch (refreshError) {
        // إذا فشل التجديد (الـ Refresh Token منتهي أيضاً)، سجل خروج المستخدم
        localStorage.removeItem('accessToken');
        window.location.href = '/auth/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;