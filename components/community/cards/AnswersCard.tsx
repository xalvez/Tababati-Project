import Image from "next/image";
import React from "react";

interface AnswerCardProps {
  userName: string;
  question: string;
  userImage: string | null;
}

export const AnswerCard: React.FC<AnswerCardProps> = ({
  userName,
  question,
  userImage,
}) => {
  return (
    <div
      className="bg-white p-4 mb-4 rounded-xl shadow-sm border border-gray-100 flex flex-col gap-4"
      dir="rtl"
    >
      {/* الجزء العلوي: معلومات المستخدم والسؤال */}
      <div className="flex items-start gap-3">
        <div className="relative w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 font-bold overflow-hidden shrink-0">
          {userImage ? (
            <Image
              src={userImage}
              alt={userName}
              fill
              className="object-cover"
            />
          ) : (
            <span>{userName.charAt(0)}</span>
          )}
        </div>

        <div className="flex-1">
          <h4 className="text-sm font-bold text-gray-700 mb-1">{userName}</h4>
          <p className="text-sm text-gray-600 leading-relaxed">{question}</p>
        </div>
      </div>
    </div>
  );
};
