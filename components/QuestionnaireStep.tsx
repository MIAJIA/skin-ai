import React, { useState } from 'react';
import { Button } from './Button';
import { UserInput, TimeBudget, LifePattern, Language } from '../types';

interface QuestionnaireStepProps {
  initialData: Partial<UserInput>;
  onSubmit: (data: Partial<UserInput>) => void;
  onBack: () => void;
  language: Language;
}

const TEXT = {
  en: {
    heading: "Your Context",
    subheading: "Help Styla design a routine you can actually stick to.",
    goalsLabel: "Top 1-2 Skin Goals",
    timeLabel: "Honest Daily Time Budget",
    lifeLabel: "Weekly Rhythm",
    notesLabel: "Any other thing you want to share?",
    notesPlaceholder: "Specific allergies, sensitivities, or context about your skin history...",
    treatmentsLabel: "Professional Treatments Plan",
    treatmentsSub: "(e.g. Laser, Microneedling, Strong Peels)",
    treatmentsYes: "Active / Planned (I do them or want to)",
    treatmentsNo: "No, I stick to daily skincare only",
    devicesLabel: "Tools available",
    devicesOtherPlaceholder: "Other device (e.g. Steamer)",
    back: "Back",
    generate: "Generate Skin Map",
    goals: {
      "Acne / Breakouts": "Acne / Breakouts",
      "Acne Marks / Scars": "Acne Marks / Scars",
      "Large Pores": "Large Pores",
      "Redness / Sensitivity": "Redness / Sensitivity",
      "Dullness": "Dullness",
      "Fine Lines / Aging": "Fine Lines / Aging",
      "Texture / Bumps": "Texture / Bumps",
      "Pigmentation / Dark Spots": "Pigmentation / Dark Spots"
    },
    time: {
      [TimeBudget.MINIMAL]: "Up to 3 minutes",
      [TimeBudget.MODERATE]: "5–15 minutes",
      [TimeBudget.DEDICATED]: "15–30 minutes"
    },
    life: {
      [LifePattern.WEEKDAYS_BUSY]: "Weekdays busy, weekends free",
      [LifePattern.EVENINGS_BUSY]: "Evenings busy, mornings free",
      [LifePattern.SHIFT_WORK]: "Irregular / Shift work",
      [LifePattern.PARENT_LIFE]: "Chaos until 8pm, then free",
      [LifePattern.CONSISTENT]: "Consistent daily schedule"
    }
  },
  zh: {
    heading: "您的背景信息",
    subheading: "帮助 Styla 设计一个您能真正坚持的护肤方案。",
    goalsLabel: "首要 1-2 个护肤目标",
    timeLabel: "每日护肤时间预算",
    lifeLabel: "生活节奏",
    notesLabel: "还有什么想分享的吗？",
    notesPlaceholder: "过敏源、特殊敏感情况、或关于您皮肤历史的补充...",
    treatmentsLabel: "医美项目计划",
    treatmentsSub: "(如：激光、微针、刷酸等)",
    treatmentsYes: "有 (正在做或计划开始)",
    treatmentsNo: "没有 (只使用日常护肤品)",
    devicesLabel: "现有美容仪器",
    devicesOtherPlaceholder: "其他仪器 (如：蒸脸仪)",
    back: "返回",
    generate: "生成护肤地图",
    goals: {
      "Acne / Breakouts": "痤疮 / 痘痘",
      "Acne Marks / Scars": "痘印 / 疤痕",
      "Large Pores": "毛孔粗大",
      "Redness / Sensitivity": "泛红 / 敏感",
      "Dullness": "肤色暗沉",
      "Fine Lines / Aging": "细纹 / 抗衰老",
      "Texture / Bumps": "皮肤粗糙 / 颗粒感",
      "Pigmentation / Dark Spots": "色素沉着 / 色斑"
    },
    time: {
      [TimeBudget.MINIMAL]: "最多 3 分钟",
      [TimeBudget.MODERATE]: "5–15 分钟",
      [TimeBudget.DEDICATED]: "15–30 分钟"
    },
    life: {
      [LifePattern.WEEKDAYS_BUSY]: "工作日忙碌，周末空闲",
      [LifePattern.EVENINGS_BUSY]: "晚上忙碌，早上空闲",
      [LifePattern.SHIFT_WORK]: "作息不规律 / 倒班",
      [LifePattern.PARENT_LIFE]: "晚上8点前很忙，之后空闲",
      [LifePattern.CONSISTENT]: "作息规律"
    }
  }
};

const GOALS_KEYS = [
  "Acne / Breakouts", "Acne Marks / Scars", "Large Pores", "Redness / Sensitivity",
  "Dullness", "Fine Lines / Aging", "Texture / Bumps", "Pigmentation / Dark Spots"
];

const DEVICE_OPTIONS = [
  "LED Mask", "Microcurrent", "Gua Sha / Roller", "High Frequency", "Laser Device", "Ice Roller"
];

export const QuestionnaireStep: React.FC<QuestionnaireStepProps> = ({ initialData, onSubmit, onBack, language }) => {
  const t = TEXT[language];
  const [goals, setGoals] = useState<string[]>(initialData.goals || []);
  const [timeBudget, setTimeBudget] = useState<TimeBudget>(initialData.timeBudget || TimeBudget.MODERATE);
  const [lifePattern, setLifePattern] = useState<LifePattern>(initialData.lifePattern || LifePattern.CONSISTENT);
  const [proTreatments, setProTreatments] = useState<boolean>(initialData.professionalTreatments || false);
  const [devices, setDevices] = useState<string[]>(initialData.devices || []);
  const [otherDevice, setOtherDevice] = useState<string>("");
  const [additionalNotes, setAdditionalNotes] = useState<string>(initialData.additionalNotes || "");

  const toggleGoal = (goalKey: string) => {
    if (goals.includes(goalKey)) setGoals(goals.filter(g => g !== goalKey));
    else if (goals.length < 2) setGoals([...goals, goalKey]);
  };

  const toggleDevice = (dev: string) => {
    if (devices.includes(dev)) setDevices(devices.filter(d => d !== dev));
    else setDevices([...devices, dev]);
  };

  const handleSubmit = () => {
    const finalDevices = otherDevice.trim() ? [...devices, otherDevice.trim()] : devices;
    onSubmit({
      goals,
      timeBudget,
      lifePattern,
      professionalTreatments: proTreatments,
      devices: finalDevices,
      additionalNotes: additionalNotes
    });
  };

  const isReady = goals.length > 0;

  return (
    <div className="space-y-10 animate-fade-in max-w-2xl mx-auto pb-12">
      <div className="text-center">
        <h2 className="text-3xl font-serif font-light text-stone-800">{t.heading}</h2>
        <p className="text-stone-500 mt-2">{t.subheading}</p>
      </div>

      {/* 1. Goals */}
      <section>
        <h3 className="text-lg font-medium mb-3">{t.goalsLabel}</h3>
        <div className="flex flex-wrap gap-2">
          {GOALS_KEYS.map(key => (
            <button
              key={key}
              onClick={() => toggleGoal(key)}
              className={`px-4 py-2 rounded-full text-sm border transition-all ${
                goals.includes(key) 
                  ? 'bg-stone-800 text-white border-stone-800' 
                  : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400'
              } ${!goals.includes(key) && goals.length >= 2 ? 'opacity-50 cursor-not-allowed' : ''}`}
              disabled={!goals.includes(key) && goals.length >= 2}
            >
              {(t.goals as any)[key]}
            </button>
          ))}
        </div>
      </section>

      {/* 2. Time Budget */}
      <section>
        <h3 className="text-lg font-medium mb-3">{t.timeLabel}</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {Object.values(TimeBudget).map((tb) => (
            <button
              key={tb}
              onClick={() => setTimeBudget(tb)}
              className={`p-3 rounded-lg border text-sm text-center transition-all ${
                timeBudget === tb 
                  ? 'bg-stone-100 border-stone-800 font-medium' 
                  : 'bg-white border-stone-200 text-stone-500 hover:bg-stone-50'
              }`}
            >
              {t.time[tb]}
            </button>
          ))}
        </div>
      </section>

      {/* 3. Lifestyle */}
      <section>
        <h3 className="text-lg font-medium mb-3">{t.lifeLabel}</h3>
        <select 
          className="w-full p-3 border border-stone-200 rounded-lg bg-white text-stone-700 focus:ring-2 focus:ring-stone-400 outline-none"
          value={lifePattern}
          onChange={(e) => setLifePattern(e.target.value as LifePattern)}
        >
          {Object.values(LifePattern).map((lp) => (
            <option key={lp} value={lp}>{t.life[lp]}</option>
          ))}
        </select>
      </section>

      {/* 4. Products & Context */}
      <section className="space-y-6">
        <div>
          <h3 className="text-lg font-medium mb-2">{t.notesLabel}</h3>
          <textarea
            className="w-full p-3 border border-stone-200 rounded-lg bg-white text-sm focus:ring-2 focus:ring-stone-400 outline-none"
            rows={3}
            placeholder={t.notesPlaceholder}
            value={additionalNotes}
            onChange={(e) => setAdditionalNotes(e.target.value)}
          />
        </div>

        <div>
           <h3 className="text-lg font-medium mb-1">{t.treatmentsLabel}</h3>
           <p className="text-xs text-stone-400 mb-3">{t.treatmentsSub}</p>
           <div className="flex flex-col gap-3">
             <label className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${proTreatments ? 'bg-stone-50 border-stone-400' : 'bg-white border-stone-200'}`}>
               <input type="radio" checked={proTreatments} onChange={() => setProTreatments(true)} className="accent-stone-800 w-4 h-4" />
               <span className="text-stone-700 text-sm font-medium">{t.treatmentsYes}</span>
             </label>
             <label className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${!proTreatments ? 'bg-stone-50 border-stone-400' : 'bg-white border-stone-200'}`}>
               <input type="radio" checked={!proTreatments} onChange={() => setProTreatments(false)} className="accent-stone-800 w-4 h-4" />
               <span className="text-stone-700 text-sm font-medium">{t.treatmentsNo}</span>
             </label>
           </div>
        </div>
        
        {/* Devices Section - Always visible but styled better */}
        <div>
          <h3 className="text-lg font-medium mb-3">{t.devicesLabel}</h3>
          <div className="flex flex-wrap gap-2 mb-3">
              {DEVICE_OPTIONS.map(d => (
                  <button
                  key={d}
                  onClick={() => toggleDevice(d)}
                  className={`px-3 py-1 rounded-md text-xs border transition-all ${
                      devices.includes(d)
                      ? 'bg-stone-200 border-stone-300 text-stone-800'
                      : 'bg-white border-stone-200 text-stone-400 hover:border-stone-300'
                  }`}
                  >
                  {d}
                  </button>
              ))}
          </div>
          <input 
            type="text" 
            className="w-full p-3 border border-stone-200 rounded-lg bg-white text-sm focus:ring-2 focus:ring-stone-400 outline-none"
            placeholder={t.devicesOtherPlaceholder}
            value={otherDevice}
            onChange={(e) => setOtherDevice(e.target.value)}
          />
        </div>
      </section>

      <div className="flex gap-4 pt-4 border-t border-stone-200">
        <Button variant="secondary" onClick={onBack} className="w-1/3">{t.back}</Button>
        <Button onClick={handleSubmit} disabled={!isReady} className="w-2/3">{t.generate} &rarr;</Button>
      </div>
    </div>
  );
};