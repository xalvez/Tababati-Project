'use client';

import React, { useState, useRef, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Smartphone, ArrowRight, Lock, Eye, EyeOff, CheckCircle2, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import axios from 'axios';
import { toast } from 'sonner';

function getPasswordStrength(password: string) {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return score;
}

function PasswordStrengthBar({ password }: { password: string }) {
  const strength = useMemo(() => getPasswordStrength(password), [password]);
  const segments = 5;
  const getColor = (index: number) => {
    if (index >= strength) return 'bg-border';
    if (strength <= 2) return 'bg-destructive';
    if (strength <= 3) return 'bg-yellow-400';
    return 'bg-[#068E84]';
  };
  const getLabel = () => {
    if (!password) return '';
    if (strength <= 2) return 'ضعيفة';
    if (strength <= 4) return 'متوسطة';
    return 'قوية جداً';
  };
  if (!password) return null;
  return (
    <div className="space-y-1 mt-1">
      <div className="flex items-center justify-between text-[10px]">
        <span className="text-muted-foreground">قوة كلمة المرور</span>
        <span className="font-medium text-muted-foreground">{getLabel()}</span>
      </div>
      <div className="flex gap-1">
        {Array.from({ length: segments }).map((_, i) => (
          <div key={i} className={`h-1 flex-1 rounded-full ${getColor(i)}`} />
        ))}
      </div>
    </div>
  );
}

export default function ForgotPasswordForm() {
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [showErrors, setShowErrors] = useState(false); // أضفنا حالة لمراقبة الخطأ

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmedPassword, setShowConfirmedPassword] = useState(false);
  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: '',
  });

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const strength = useMemo(() => getPasswordStrength(formData.password), [formData.password]);

  // شرط رقم الهاتف (10 أرقام ويبدأ بـ 09)
  const isPhoneValid = phone.length === 10 && phone.startsWith('09');

  // التحكم بإدخال الهاتف
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, ''); // منع غير الأرقام
    if (value.length <= 10) {
      setPhone(value);
    }
  };

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setShowErrors(true);

    if (!isPhoneValid) {
      toast.error('يرجى إدخال رقم هاتف صحيح');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/doctors/forgot-password/request-otp`,
        { phone },
      );
      if (response.status === 200) {
        toast.success('تم إرسال رمز التحقق بنجاح');
        setStep(2);
      }
    } catch (error) {
      toast.error('خطأ في إرسال الرمز، تأكد من الرقم');
    } finally {
      setLoading(false);
    }
  };

  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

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
        className={`text-xs mt-1 block font-medium ${isValid ? 'text-[#068E84]' : 'text-red-500 animate-in fade-in'}`}
      >
        {text} {isValid ? '✓' : ''}
      </span>
    );
  };

  const handleOtpChange = (value: string, index: number) => {
    if (isNaN(Number(value))) return;
    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);
    setIsError(false);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) inputRefs.current[index - 1]?.focus();
  };

  const handleVerifyCode = async () => {
    const fullCode = otp.join('');
    if (fullCode.length < 6) return;
    setLoading(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/doctors/forgot-password/verify-otp`,
        { phone, otp: fullCode },
      );
      if (response.status === 200) setStep(3);
    } catch (error) {
      setIsError(true);
      toast.error('الرمز غير صحيح');
      setTimeout(() => setIsError(false), 500);
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) return;
    setLoading(true);
    try {
      const fullCode = otp.join('');
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/doctors/forgot-password/reset`,
        {
          phone,
          otp: fullCode,
          newPassword: formData.password,
        },
      );
      if (response.status === 200) {
        toast.success('تم تغيير كلمة المرور بنجاح');

        router.push('/auth/login');
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'حدث خطأ أثناء إعادة التعيين');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto text-center transition-all duration-500">
      {step < 3 && (
        <div className="flex justify-end mb-6">
          <Link
            href="/auth/login"
            className="flex items-center text-[#068E84] font-bold hover:gap-2 transition-all group"
          >
            العودة لتسجيل الدخول
            <ArrowLeft className="h-5 w-5 ml-1 transition-transform group-hover:-translate-x-1" />
          </Link>
        </div>
      )}

      {step === 1 && (
        <div className="animate-in fade-in slide-in-from-right-4 duration-500">
          <h1 className="mb-4 text-2xl sm:text-4xl font-extrabold text-[#068E84] tracking-tight leading-tight">
            نسيت كلمة المرور؟
          </h1>
          <p className="text-lg text-muted-foreground mb-10">أدخل رقم موبايلك لإرسال رمز التحقق</p>

          <form onSubmit={handleSendCode} className="space-y-10">
            {' '}
            {/* زدنا المسافة للرسالة */}
            <div className="text-right space-y-2 relative">
              <Label className="pr-1 font-semibold">رقم الموبايل</Label>
              <div className="relative">
                <Input
                  required
                  value={phone}
                  onChange={handlePhoneChange}
                  className={`h-14 rounded-xl border-[#66BDC5] ps-12 text-right text-lg focus-visible:ring-[#66BDC5] transition-all ${
                    phone &&
                    (isPhoneValid
                      ? 'border-green-500 ring-green-500/10'
                      : 'border-red-500 ring-red-500/10')
                  }`}
                  placeholder="09xxxxxxxx"
                />
                <Smartphone className="absolute start-4 top-1/2 -translate-y-1/2 transition-colors text-[#068E84] " />
              </div>
              <ValidationMsg
                show={!!phone || showErrors}
                isValid={isPhoneValid}
                text={isPhoneValid ? '' : 'يجب أن يكون 10 أرقام ويبدأ بـ 09'}
              />
            </div>
            <Button
              disabled={loading}
              className="h-16 w-full rounded-2xl text-xl font-bold bg-[#068E84] hover:bg-[#0d625d] shadow-lg shadow-cyan-100 transition-all"
            >
              {loading ? 'جاري الإرسال...' : 'إرسال رمز التحقق'}
            </Button>
          </form>
        </div>
      )}

      {/* الخطوة 2 و 3 تبقى كما هي دون أي تغيير في التصميم */}
      {step === 2 && (
        <div className="animate-in fade-in zoom-in-95 duration-500">
          <h1 className="mb-4 text-5xl font-extrabold text-[#068E84]">رمز التحقق</h1>
          <p className="text-lg text-muted-foreground mb-10">
            أدخل الرمز المكون من 6 أرقام المرسل إلى {phone}
          </p>
          <div
            className={`flex justify-center gap-2 mb-8 ${isError ? 'animate-shake' : ''}`}
            style={{ direction: 'ltr' }}
          >
            {otp.map((digit, index) => (
              <input
                key={index}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                onChange={(e) => handleOtpChange(e.target.value, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={`w-12 h-16 text-2xl font-bold text-center border-2 rounded-xl focus:border-[#068E84] focus:ring-2 focus:ring-[#068E84]/20 outline-none transition-all
                  ${isError ? 'border-destructive bg-destructive/10 text-destructive' : 'border-[#068E84] bg-white'}
                `}
              />
            ))}
          </div>
          <div className="flex flex-col items-center gap-6">
            <Button
              onClick={handleVerifyCode}
              disabled={loading || otp.includes('')}
              className="h-16 w-full rounded-2xl text-xl font-bold bg-[#068E84] hover:bg-[#0d625d] shadow-lg shadow-cyan-100"
            >
              {loading ? 'جاري التحقق...' : 'تحقق من الرمز'}
            </Button>
            <button onClick={() => setStep(1)} className="text-[#068E84] font-bold hover:underline">
              تغيير رقم الموبايل؟
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="animate-in fade-in slide-in-from-left-4 duration-500">
          <h1 className="mb-4 text-5xl font-extrabold text-[#068E84] tracking-tight">
            كلمة مرور جديدة
          </h1>
          <p className="text-lg text-muted-foreground mb-10">
            قم بإنشاء كلمة مرور قوية وسهلة التذكر
          </p>
          <form onSubmit={handleResetPassword} className="space-y-6 text-right">
            <div className="space-y-2">
              <Label className="pr-1 font-semibold">كلمة المرور الجديدة</Label>
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  required
                  className="h-14 rounded-xl border-[#068E84] ps-12 pe-12 text-right"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
                <Lock className="absolute start-4 top-1/2 -translate-y-1/2 h-6 w-6 text-[#068E84]" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute end-4 top-1/2 -translate-y-1/2 text-[#068E84]"
                >
                  {showPassword ? <EyeOff className="h-6 w-6" /> : <Eye className="h-6 w-6" />}
                </button>
              </div>
              <ValidationMsg
                show={showErrors || !!formData.password}
                isValid={passwordRegex.test(formData.password)}
                text={
                  passwordRegex.test(formData.password) || formData.password.length === 0
                    ? ''
                    : 'تحتاج 8 رموز متنوعة (A,a,1,@)'
                }
              />
              <PasswordStrengthBar password={formData.password} />
            </div>
            <div className="space-y-2">
              <Label className="pr-1 font-semibold">تأكيد كلمة المرور</Label>
              <div className="relative">
                <Input
                  disabled={!passwordRegex.test(formData.password)}
                  type="password"
                  required
                  className={'h-14 rounded-xl ps-12 text-right transition-all border-[#068E84]'}
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      confirmPassword: e.target.value,
                    })
                  }
                />
                <Lock className="absolute start-4 top-1/2 -translate-y-1/2 h-6 w-6 text-[#068E84]" />
                <button
                  type="button"
                  disabled={!passwordRegex.test(formData.password)}
                  onClick={() => setShowConfirmedPassword(!showConfirmedPassword)}
                  className="absolute end-4 top-1/2 -translate-y-1/2 text-[#068E84]"
                >
                  {showConfirmedPassword ? (
                    <EyeOff className="h-6 w-6" />
                  ) : (
                    <Eye className="h-6 w-6" />
                  )}
                </button>
              </div>
            </div>
            <Button
              type="submit"
              disabled={
                loading || !formData.password || formData.password !== formData.confirmPassword
              }
              className="h-16 w-full rounded-2xl text-xl font-bold bg-[#068E84] hover:bg-[#0d625d] shadow-lg shadow-cyan-100 transition-all"
            >
              {loading ? 'جاري التحديث...' : 'حفظ كلمة المرور الجديدة'}
            </Button>
          </form>
        </div>
      )}
    </div>
  );
}
