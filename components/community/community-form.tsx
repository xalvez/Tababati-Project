'use client';
import { useState } from 'react';
import { TabButton } from './TabButtons';
import { GeneralContent } from '../community/Tabs/GeneralContent';
import { SpecialtyContent } from './Tabs/SpecialtyContent';
import { AnswersContent } from '../community/Tabs/AnswersContent';

export default function CommunityForm() {
  const [activeTab, setActiveTab] = useState('general');

  // خريطة (Map) لربط المعرف بالمكون البرمجي
  const renderContent = () => {
    switch (activeTab) {
      case 'general':
        return <GeneralContent />;
      case 'specialty':
        return <SpecialtyContent />;
      case 'answered':
        return <AnswersContent />;
      default:
        return null;
    }
  };

  return (
    <div className="w-full bg-white shadow-sm rounded-lg overflow-hidden" dir="rtl">
      {/* 1. رأس التبويبات */}
      <div className="flex border-b border-gray-100">
        <TabButton
          label="عام"
          isActive={activeTab === 'general'}
          onClick={() => setActiveTab('general')}
        />
        <TabButton
          label="أسئلة تخصصية"
          isActive={activeTab === 'specialty'}
          onClick={() => setActiveTab('specialty')}
        />
        <TabButton
          label="قمت بالإجابة عليه"
          isActive={activeTab === 'answered'}
          onClick={() => setActiveTab('answered')}
        />
      </div>

      {/* 2. منطقة المحتوى */}
      <div className="p-4 bg-gray-50">{renderContent()}</div>
    </div>
  );
}
