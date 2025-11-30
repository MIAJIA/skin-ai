import React from 'react';
import { Button } from './Button';
import { Language } from '../types';

interface UploadStepProps {
  onNext: (faceFiles: File[], productFiles: File[]) => void;
  language: Language;
}

const TEXT = {
  en: {
    heading: "First, let's see your skin.",
    subheading: "Upload 1–2 photos of your face in natural light. No makeup, no filters. Your privacy is paramount; photos are analyzed once and not stored.",
    faceLabel: "Upload Face Photos",
    faceSub: "Front and/or side profile",
    faceCount: (n: number) => `${n} photo(s) selected`,
    choose: "Choose Photos",
    shelfLabel: "Current Shelf (Optional)",
    shelfSub: "Photo of your current products",
    shelfCount: (n: number) => `${n} photo(s) selected`,
    next: "Next Step"
  },
  zh: {
    heading: "首先，让我们看看您的皮肤。",
    subheading: "请上传 1-2 张自然光下的面部照片。无妆容，无滤镜。您的隐私至关重要；照片仅用于一次性分析，不会被存储。",
    faceLabel: "上传面部照片",
    faceSub: "正面或侧面轮廓",
    faceCount: (n: number) => `已选 ${n} 张照片`,
    choose: "选择照片",
    shelfLabel: "现有产品（可选）",
    shelfSub: "拍摄您当前使用的护肤品",
    shelfCount: (n: number) => `已选 ${n} 张照片`,
    next: "下一步"
  }
};

export const UploadStep: React.FC<UploadStepProps> = ({ onNext, language }) => {
  const [faceFiles, setFaceFiles] = React.useState<File[]>([]);
  const [productFiles, setProductFiles] = React.useState<File[]>([]);
  const t = TEXT[language];

  const handleFaceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setFaceFiles(Array.from(e.target.files));
  };

  const handleProductChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setProductFiles(Array.from(e.target.files));
  };

  const isReady = faceFiles.length > 0;

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-serif font-light text-stone-800">{t.heading}</h2>
        <p className="text-stone-500 max-w-md mx-auto">
          {t.subheading}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Face Upload */}
        <div className="border-2 border-dashed border-stone-300 rounded-xl p-8 text-center bg-white/50 hover:bg-white transition-colors">
          <label className="cursor-pointer block">
            <input type="file" accept="image/*" multiple className="hidden" onChange={handleFaceChange} />
            <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">📸</div>
            <h3 className="font-medium text-stone-800 mb-1">{t.faceLabel}</h3>
            <p className="text-xs text-stone-400 mb-4">{t.faceSub}</p>
            <div className="text-sm font-semibold text-stone-600 bg-stone-100 py-2 px-4 rounded-md inline-block">
              {faceFiles.length > 0 ? t.faceCount(faceFiles.length) : t.choose}
            </div>
          </label>
        </div>

        {/* Product Upload */}
        <div className="border-2 border-dashed border-stone-300 rounded-xl p-8 text-center bg-white/50 hover:bg-white transition-colors">
          <label className="cursor-pointer block">
            <input type="file" accept="image/*" multiple className="hidden" onChange={handleProductChange} />
            <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">🧴</div>
            <h3 className="font-medium text-stone-800 mb-1">{t.shelfLabel}</h3>
            <p className="text-xs text-stone-400 mb-4">{t.shelfSub}</p>
            <div className="text-sm font-semibold text-stone-600 bg-stone-100 py-2 px-4 rounded-md inline-block">
              {productFiles.length > 0 ? t.shelfCount(productFiles.length) : t.choose}
            </div>
          </label>
        </div>
      </div>

      <div className="flex justify-center pt-6">
        <Button 
          onClick={() => onNext(faceFiles, productFiles)} 
          disabled={!isReady}
          className="w-full md:w-auto min-w-[200px]"
        >
          {t.next} &rarr;
        </Button>
      </div>
    </div>
  );
};