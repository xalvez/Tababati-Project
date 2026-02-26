"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import axios from "axios";
import { toast } from "sonner";

export function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showErrors, setShowErrors] = useState(false); // لمراقبة الضغط على الزر

  // دالة التحقق من صحة الرقم (يبدأ بـ 09 ويبلغ طوله 10 أرقام)
  const isPhoneValid = phone.length === 10 && phone.startsWith("09");

  // تابع مساعد لعرض الرسالة (مثل صفحة الـ Register)
  const ValidationMsg = ({
    isValid,
    text,
    show,
  }: {
    isValid: boolean;
    text: string;
    show: boolean;
  }) => {
    if (!show) return null;
    return (
      <span
        className={`text-xs mt-1 block font-medium absolute -bottom-5 right-1 ${isValid ? "text-[068E84]" : "text-red-500"}`}
      >
        {text} {isValid ? "✓" : ""}
      </span>
    );
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // منع إدخال أي شيء غير الأرقام وتحديد الحد بـ 10
    const value = e.target.value.replace(/\D/g, "");
    if (value.length <= 10) {
      setPhone(value);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setShowErrors(true);

    if (!isPhoneValid) {
      toast.error("يرجى التأكد من رقم الموبايل");
      return;
    }

    setLoading(true);

    // دالة الحصول على معلومات الجهاز (ابقيتها كما هي في كودك)
    const getDeviceInfo = () => {
      if (typeof window === "undefined") return null;
      const ua = navigator.userAgent;
      let platform = "Unknown";
      if (ua.indexOf("Win") !== -1) platform = "Windows";
      if (ua.indexOf("Mac") !== -1) platform = "MacOS";
      if (ua.indexOf("X11") !== -1) platform = "UNIX";
      if (ua.indexOf("Linux") !== -1) platform = "Linux";
      if (/Android/.test(ua)) platform = "Android";
      if (/iPhone|iPad|iPod/.test(ua)) platform = "iOS";

      let deviceType = "desktop";
      if (/tablet|ipad|playbook|silk/i.test(ua)) deviceType = "tablet";
      else if (
        /Mobile|Android|iP(hone|od)|IEMobile|BlackBerry|Kindle|Opera Mini/i.test(
          ua,
        )
      )
        deviceType = "mobile";

      let browserName = "Unknown Browser";
      if (ua.includes("Firefox")) browserName = "Mozilla Firefox";
      else if (ua.includes("Chrome")) browserName = "Google Chrome";
      else if (ua.includes("Safari")) browserName = "Apple Safari";

      let deviceId = localStorage.getItem("doctor_device_id");
      if (!deviceId) {
        deviceId =
          typeof crypto.randomUUID === "function"
            ? crypto.randomUUID()
            : Math.random().toString(36).substring(2, 15);
        localStorage.setItem("doctor_device_id", deviceId);
      }

      return { deviceId, deviceName: browserName, deviceType, platform };
    };

    const payload = { phone, password, deviceInfo: getDeviceInfo() };

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/doctors/login`,
        payload,
        { withCredentials: true },
      );
      toast.success("تم تسجيل الدخول بنجاح");
      const { accessToken, refreshToken } = response.data;
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);
      router.push("/dashboard");
    } catch (error: any) {
      toast.error("فشل تسجيل الدخول", {
        description:
          error.response?.data?.message || "تأكد من الرقم أو كلمة المرور",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto text-center">
      <h1 className="mb-4 text-6xl font-extrabold text-[#068E84] tracking-tight">
        مرحبًا بعودتك
      </h1>
      <p className="text-lg text-muted-foreground mb-8">
        يرجى إدخال بياناتك لتسجيل الدخول
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-10">
        {" "}
        {/* زدت الـ spacing شوي مشان الرسائل */}
        <div className="w-full space-y-2 text-right relative">
          <Label
            htmlFor="phone"
            className="text-sm font-semibold text-foreground pr-1"
          >
            رقم الموبايل
          </Label>
          <div className="relative w-full">
            <Input
              id="phone"
              type="text"
              required
              value={phone}
              onChange={handlePhoneChange}
              className={`h-14 rounded-xl border-[#068E84] bg-white pe-4 ps-12 text-right transition-all ${
                phone && (isPhoneValid ? "border-green-500" : "border-red-500")
              }`}
              placeholder="09xxxxxxxx"
            />
            <Smartphone className="absolute start-4 top-1/2 h-6 w-6 -translate-y-1/2 text-[#068E84]" />
          </div>
          <ValidationMsg
            show={!!phone || showErrors}
            isValid={isPhoneValid}
            text={isPhoneValid ? "" : "يجب أن يكون 10 أرقام ويبدأ بـ 09"}
          />
        </div>
        <div className="space-y-2 text-right relative">
          <Label
            htmlFor="password"
            className="text-sm font-semibold text-foreground pr-1"
          >
            كلمة المرور
          </Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-14 rounded-xl border-[#068E84] bg-white pe-12 ps-12 text-right"
              placeholder="••••••••"
            />
            <Lock className="absolute start-4 top-1/2 h-6 w-6 -translate-y-1/2 text-[#068E84]" />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute end-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-[#068E84]"
            >
              {showPassword ? (
                <EyeOff className="h-6 w-6 text-[#068E84]" />
              ) : (
                <Eye className="h-6 w-6 text-[#068E84]" />
              )}
            </button>
          </div>
          <Link
            href="/auth/forget-password"
            className="text-[#068E84] font-bold underline hover:text-[#0d625d] inline-block mt-2"
          >
            نسيت كلمة المرور ؟
          </Link>
        </div>
        <Button
          type="submit"
          disabled={loading}
          className="h-14 w-full rounded-xl text-xl font-bold bg-[#068E84] hover:bg-[#0d625d] text-white shadow-lg transition-all active:scale-[0.98]"
        >
          {loading ? "جاري التحميل..." : "تسجيل دخول"}
        </Button>
      </form>

      <p className="mt-12 text-base text-muted-foreground">
        ليس لديك حساب؟{" "}
        <Link
          href="/auth/register"
          className="font-bold text-[#068E84] hover:underline"
        >
          أنشئ حسابك الآن
        </Link>
      </p>
    </div>
  );
}
