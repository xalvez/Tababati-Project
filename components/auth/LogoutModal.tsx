"use client"; // ضروري في Next.js
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface LogoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  message?: string;
}

export default function LogoutModal({ 
  isOpen, 
  onClose, 
  onConfirm, 
  message = "هل أنت متأكد من تنفيذ هذه العملية؟" 
}: LogoutModalProps) {
  
  // حالة للتأكد أن المكون تم تحميله في المتصفح (Client-side)
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // إذا كان مغلقاً أو لم يتم التحميل بعد، لا ترسم شيئاً
  if (!isOpen || !mounted) return null;

  // استخدام Portal لنقل الـ Modal إلى خارج حدود الـ Sidebar
  return createPortal(
    <div className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm flex justify-center items-center p-4">
      <div 
        className="bg-white p-6 rounded-2xl shadow-2xl w-full max-w-sm text-right animate-in fade-in zoom-in duration-200" 
        dir="rtl"
      >
        <h2 className="text-xl font-bold mb-3 text-gray-800">تأكيد العملية</h2>
        <p className="text-gray-600 leading-relaxed mb-6">{message}</p>
        
        <div className="flex gap-3">
          <button 
            onClick={onClose} 
            className="flex-1 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-semibold transition-all"
          >
            إلغاء
          </button>
          <button 
            onClick={() => {
              onConfirm();
              onClose();
            }} 
            className="flex-1 px-4 py-2.5 bg-red-500 hover:bg-red-600 text-white rounded-xl font-semibold transition-all shadow-md shadow-red-100"
          >
            تأكيد
          </button>
        </div>
      </div>
    </div>,
    document.body // يتم الرسم هنا في نهاية الصفحة
  );
}