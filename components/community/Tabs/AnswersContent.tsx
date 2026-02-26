'use client';

import api from '@/lib/axios';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { AnswerCard } from '@/components/community/cards/AnswersCard';
import NoContent from '@/assets/image/community/NoContent.svg';
import Question from '@/lib/QuestionsScheme';

export const AnswersContent = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await api.get(
          'http://192.168.1.103:3002/api/v1/questions/doctor?filter=myAnswers',
        );
        setQuestions(response.data.data);
      } catch (error) {
        toast.error('خطأ في جلب البيانات');
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  if (loading) return <div className="text-center py-10">جاري تحميل الأسئلة...</div>;
  return (
    <div className="space-y-4 pt-4 min-h-[400px]">
      {questions.length > 0 ? (
        questions.map((q) => (
          <AnswerCard
            key={q._id}
            userName={q.asker.name}
            question={q.content}
            userImage={q.asker.image}
          />
        ))
      ) : (
        <div className="flex flex-col items-center justify-center py-20 animate-in fade-in duration-500">
          <img
            src={NoContent.src}
            alt="No Questions"
            className="w-64 h-64 object-contain mb-6 opacity-80"
          />
          <h3 className="text-xl font-bold text-slate-700 mb-2">
            لا توجد أسئلة تم الاجابة عليها حالياً
          </h3>
          <p className="text-slate-400 text-sm">
            سيتم عرض الأسئلة الجديدة التي تم الاجابة عليها هنا فور وصولها
          </p>
        </div>
        // -------------------------------
      )}
    </div>
  );
};
