'use client';

import {
  Camera,
  User,
  Phone,
  MessageCircle,
  PhoneCall,
  MapPin,
  Shield,
  Stethoscope,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import api from '@/lib/axios';
import { toast } from 'sonner';
import { useState } from 'react';
import LogoutModal from '@/components/auth/LogoutModal';

interface ProfileFieldProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  valueColor?: string;
}

const handleLogout = async () => {
  const deviceId = localStorage.getItem('doctor_device_id');
  try {
    const response = await api.post(`/doctors/logout/all`, {}, { withCredentials: true });

    if (response.status === 200 || response.status === 201) {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('doctor_device_id');
      toast.success('تم تسجيل الخروج من كافة الأجهزة بنجاح');

      setTimeout(() => {
        window.location.href = '/auth/login';
      }, 2000);
    } else {
      toast.error('فشل تسجيل الخروج من كافة الأجهزة');
      return;
    }
  } catch (error) {
    toast.error('فشل تسجيل الخروج من كافة الأجهزة');
  }
};

function ProfileField({ icon, label, value, valueColor }: ProfileFieldProps) {
  return (
    <div className="flex items-start w-full gap-4 border-b border-border px-6 py-4 " dir="ltr">
      <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center text-primary">
        {icon}
      </div>
      <div className="flex flex-1 flex-col items-end">
        <span className="text-sm font-semibold text-foreground">{label}</span>
        <span className={`text-sm font-bold ${valueColor || 'text-black'}`}>{value}</span>
      </div>
    </div>
  );
}

export function ProfileCard() {
  const [showModal, setShowModal] = useState(false);

  const handleLogout = async () => {
    try {
      const response = await api.post(`/doctors/logout/all`, {}, { withCredentials: true });

      if (response.status === 200 || response.status === 201) {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('doctor_device_id');
        toast.success('تم تسجيل الخروج من كافة الأجهزة بنجاح');
        setShowModal(false);

        setTimeout(() => {
          window.location.href = '/auth/login';
        }, 1000);
      } else {
        toast.error('فشل تسجيل الخروج من كافة الأجهزة');
        return;
      }
    } catch (error) {
      toast.error('فشل تسجيل الخروج من كافة الأجهزة');
    }
  };

  return (
    <div className="overflow-hidden w-full rounded-2xl border border-[#66BDC5] bg-card shadow-sm">
      {/* Profile Photo Section */}
      <div className="flex items-center gap-4 border-b border-border px-6 py-5 relative " dir="ltr">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center text-primary">
          <Camera className="h-5 w-5" />
        </div>
        <div className="flex flex-1 items-center justify-end gap-4">
          <span className="text-sm font-semibold text-foreground">{'صورة الملف الشخصي'}</span>
          <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-border">
            <img
              src="public/doctor-avatar.jpg"
              alt="صورة الملف الشخصي"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Fields */}
      <ProfileField icon={<User className="h-5 w-5" />} label="الاسم" value="د.مجدي امين جرجر" />
      <ProfileField icon={<Phone className="h-5 w-5" />} label="رقم جوال" value="0960015453" />
      <ProfileField
        icon={
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.612.638l4.684-1.398A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.24 0-4.318-.726-6.003-1.956a.5.5 0 00-.394-.085l-3.435 1.026.958-3.272a.5.5 0 00-.064-.412A9.945 9.945 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z" />
          </svg>
        }
        label="رقم واتس اب"
        value="0960015453"
      />
      <ProfileField
        icon={<PhoneCall className="h-5 w-5" />}
        label="هاتف ثابت"
        value="011  277  246"
      />
      <ProfileField icon={<MapPin className="h-5 w-5" />} label="العنوان" value="دمشق - القصاع" />

      {/* Specialty Section */}
      <ProfileField
        icon={<Stethoscope className="h-5 w-5" />}
        label="التخصص"
        value="اختصاص نسائية وتوليد"
      />

      {/* Insurance */}
      <ProfileField icon={<Shield className="h-5 w-5" />} label="شركة تأمين" value="شركة تأمين" />

      {/* About Section */}
      <div className="px-6 py-5 ">
        <h3 className="mb-2 text-right text-base font-bold text-foreground">{'نبذة عن الطبيب'}</h3>
        <p className="text-right text-sm leading-relaxed text-muted-foreground">
          {'أخصائي في أمراض القلب والأوعية الدموية مع التركيز'}
          <br />
          {'على الرعاية الوقائية والعلاجات غير الجراحية.'}
        </p>
      </div>
      <div className="border-t border-border gap-2 px-2 py-2 flex flex-col items-start">
        <Button
          variant="outline"
          className="mx-2 mb-2 py-2 text-red-500 outline-white border-none hover:bg-red-600 hover:text-white"
          onClick={() => setShowModal(true)}
        >
          {'تسجيل الخروج من كافة الأجهزة'}
        </Button>

        <LogoutModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          onConfirm={handleLogout}
          message="تأكيد تسجيل الخروج من كافة الاجهزة ؟"
        />
      </div>
    </div>
  );
}
