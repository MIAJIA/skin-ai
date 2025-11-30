import React, { useEffect, useState } from 'react';
import { Language } from '../types';

interface LoadingStepProps {
  language: Language;
}

const TEXT = {
  en: [
    "Analyzing skin barrier...",
    "Identifying inflammation markers...",
    "Evaluating current products...",
    "Designing your minimum effective dose...",
    "Calibrating weekly rhythm...",
    "Finalizing your Skin Map..."
  ],
  zh: [
    "正在分析皮肤屏障...",
    "正在识别炎症标记...",
    "正在评估现有产品...",
    "正在设计您的最小有效护肤方案...",
    "正在调整每周护肤节奏...",
    "正在生成您的护肤地图..."
  ]
};

export const LoadingStep: React.FC<LoadingStepProps> = ({ language }) => {
  const [messageIndex, setMessageIndex] = useState(0);
  const messages = TEXT[language];

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex(prev => (prev + 1) % messages.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [messages.length]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] animate-fade-in space-y-8">
      <div className="relative w-24 h-24">
        <div className="absolute inset-0 border-4 border-stone-200 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-stone-800 rounded-full border-t-transparent animate-spin"></div>
      </div>
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-serif text-stone-800">
          {language === 'zh' ? "Styla 正在思考" : "Styla is thinking"}
        </h2>
        <p className="text-stone-500 text-sm font-medium tracking-wide animate-pulse">
          {messages[messageIndex]}
        </p>
      </div>
    </div>
  );
};