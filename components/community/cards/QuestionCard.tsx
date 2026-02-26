import Image from "next/image";
import React from "react";

interface QuestionCardProps {
  userName: string;
  question: string;
  userImage: string | null;
  doctorImage?: string;
  onAnswer?: (answer: string) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  userName,
  question,
  userImage,
  doctorImage = "/doctor-avatar.jpg",
  onAnswer,
}) => {
  const [answerText, setAnswerText] = React.useState("");

  const handleSend = () => {
    if (onAnswer && answerText.trim()) {
      onAnswer(answerText);
      setAnswerText("");
    }
  };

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

      {/* الجزء السفلي: حقل الإدخال وزر الإرسال */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <input
            type="text"
            value={answerText}
            onChange={(e) => setAnswerText(e.target.value)}
            placeholder="يمكنك الإجابة"
            className="w-full bg-gray-50 border border-gray-200 rounded-lg py-2 px-4 pr-10 text-sm focus:outline-none focus:border-teal-400 transition-colors"
          />
          {/* أيقونة الطبيب الصغيرة */}
          <div className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-gray-200 border border-white overflow-hidden shadow-sm">
            <Image
              src={doctorImage}
              alt="doctor"
              width={28}
              height={28}
              className="object-cover"
            />
          </div>
        </div>

        <button
          onClick={handleSend}
          disabled={!answerText.trim()}
          className="bg-teal-600 hover:bg-teal-700 disabled:bg-gray-300 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2 transition-all shrink-0"
        >
          <span>إرسال</span>
          <svg
            className="w-4 h-4 rotate-180"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};
