import { create } from 'zustand';

// تعريف شكل البيانات (TypeScript)
interface RegisterState {
  personalInfo: {
    firstName?: string;
    fatherName?: string;
    lastName?: string;
    phone?: string;
    password?: string;
    gender?: string;
    // أضف أي حقول أخرى من الصفحة الأولى
  };
  // دالة لتحديث البيانات
  updatePersonalInfo: (data: Partial<RegisterState['personalInfo']>) => void;
  // دالة لمسح البيانات بعد إتمام التسجيل
  resetStore: () => void;
}

export const useRegisterStore = create<RegisterState>((set) => ({
  personalInfo: {}, // الحالة الابتدائية فارغة
  
  updatePersonalInfo: (data) => 
    set((state) => ({
      personalInfo: { ...state.personalInfo, ...data }
    })),

  resetStore: () => set({ personalInfo: {} }),
}));