/*import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {

  //const hasRefreshToken = request.cookies.has('token');
  //console.log("Middleware executed. Has token:", hasRefreshToken, "Path:", request.nextUrl.pathname);
  //console.log("request" , request.cookies);

  const hasRefreshToken = localStorage.getItem("refreshToken") !== null; 
  const { pathname } = request.nextUrl;

  // 1. تحديد نوع الصفحة التي يزورها المستخدم isAuthPage = pathname.startsWith('/auth');
  const
  const isDashboardPage = pathname.startsWith('/dashboard');

  // الحالة الأولى: إذا كان المستخدم مسجل دخول (عنده توكن) ويحاول يروح للـ login أو register
  if (hasRefreshToken && isAuthPage) {
    // وجهه فوراً للداشبورد أو الصفحة الرئيسية
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // الحالة الثانية: إذا كان المستخدم غير مسجل دخول ويحاول يدخل الداشبورد
  if (!hasRefreshToken && isDashboardPage) {
    // وجهه للـ login
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  return NextResponse.next();
}

// 2. تحديث الـ matcher ليشمل كل الصفحات التي نريد مراقبتها
export const config = {
  matcher: [
    '/dashboard/:path*', 
    '/auth/:path*' // أضفنا مسارات auth هنا لكي يعمل المنطق عليها
  ],
};*/
