import React, { useState } from 'react';
import { SkinMapResponse, Language } from '../types';
import { Button } from './Button';

interface ResultStepProps {
  data: SkinMapResponse;
  onReset: () => void;
  onRefine: (feedback: string) => void;
  language: Language;
}

const TEXT = {
  en: {
    subtitle: "Your Personal Skin Map",
    tabDaily: "Daily Protocol",
    tabStrategy: "Strategic Plan",
    sectionDiagnosis: "Skin Diagnosis",
    sectionProducts: "Product Arsenal",
    sectionRoutine: "Daily Routine",
    sectionWeekly: "Weekly Rhythm",
    sectionTreatments: "Professional Treatments",
    sectionRelax: "Mind-Skin Connection",
    keep: "Keep & Use",
    add: "Add (Gap Fillers)",
    caution: "Use Carefully / Stop",
    am: "Morning (AM)",
    pm: "Evening (PM)",
    why: "Why it works:",
    proTipsHeader: "Suggested Professional Treatments",
    sopHeader: "Treatment Recovery Protocol",
    before: "Prep (Days -3 to -1)",
    dayOf: "Day Of",
    after: "Recovery (Days +1 to +7)",
    print: "Print / Save PDF",
    reset: "Start Over",
    refineTitle: "Refine Your Map",
    refinePlaceholder: "E.g., 'I actually don't want to buy a new serum' or 'I prefer a simpler morning routine'.",
    refineBtn: "Update Plan"
  },
  zh: {
    subtitle: "您的专属护肤地图",
    tabDaily: "日常护肤流程",
    tabStrategy: "长期护理策略",
    sectionDiagnosis: "皮肤诊断",
    sectionProducts: "产品库评估",
    sectionRoutine: "每日流程",
    sectionWeekly: "每周节奏",
    sectionTreatments: "医美护理",
    sectionRelax: "身心调适",
    keep: "保留使用",
    add: "建议补充",
    caution: "慎用 / 停用",
    am: "早晨 (AM)",
    pm: "晚间 (PM)",
    why: "原理：",
    proTipsHeader: "建议的医美项目",
    sopHeader: "术前术后护理方案",
    before: "术前准备 (前3天)",
    dayOf: "当天护理",
    after: "术后修复 (1-7天)",
    print: "打印 / 保存 PDF",
    reset: "重新开始",
    refineTitle: "调整您的方案",
    refinePlaceholder: "例如：'我不想买新的精华' 或 '我想早上的流程再简单一点'。",
    refineBtn: "更新方案"
  }
};

// Reusable Tooltip Component
const WithTooltip = ({ children, content }: { children?: React.ReactNode, content?: string }) => {
  if (!content) return <>{children}</>;
  return (
    <div className="group relative cursor-help w-full">
      {children}
      <div className="invisible group-hover:visible absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-stone-800 text-stone-50 text-xs rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none print:hidden">
        <span className="font-semibold block mb-1 text-amber-300">Why?</span>
        {content}
        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-stone-800"></div>
      </div>
    </div>
  );
};

export const ResultStep: React.FC<ResultStepProps> = ({ data, onReset, onRefine, language }) => {
  const t = TEXT[language];
  const [activeTab, setActiveTab] = useState<'daily' | 'strategy'>('daily');
  const [feedback, setFeedback] = useState("");
  
  const handlePrint = () => window.print();

  const DiagnosisSection = () => (
    <div className="bg-white rounded-xl border border-stone-200 p-6 shadow-sm mb-6">
      <h3 className="font-serif text-lg text-stone-800 mb-4 flex items-center gap-2">
        <span className="text-xl">🔍</span> {t.sectionDiagnosis}
      </h3>
      <div className="grid md:grid-cols-2 gap-4">
        {(data.diagnosis || []).map((d, i) => (
          <div key={i} className="flex gap-3 text-stone-700 bg-stone-50 p-3 rounded-lg border border-stone-100">
            <span className="text-stone-400 text-lg leading-none mt-0.5">•</span>
            <span className="text-sm leading-relaxed">{d.insight}</span>
          </div>
        ))}
      </div>
    </div>
  );

  const ProductCard = ({ title, items, colorClass, borderColor }: any) => (
    <div className={`p-5 rounded-xl border ${borderColor} ${colorClass} h-full`}>
      <h4 className="font-medium text-stone-800 mb-3 text-sm uppercase tracking-wider opacity-80">{title}</h4>
      <ul className="space-y-3">
        {items && items.length > 0 ? items.map((p: any, i: number) => (
          <li key={i} className="text-sm">
            <WithTooltip content={p.reason}>
              <div className="font-semibold text-stone-800 hover:text-stone-600 transition-colors">{p.name}</div>
              {p.instructions && <div className="text-stone-600 text-xs mt-1 leading-snug">{p.instructions}</div>}
            </WithTooltip>
          </li>
        )) : <li className="text-xs text-stone-400 italic">None</li>}
      </ul>
    </div>
  );

  return (
    <div className="animate-fade-in space-y-8 pb-12 w-full max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="text-center space-y-2 border-b border-stone-200 pb-6 print:pb-4">
        <h2 className="text-3xl md:text-4xl font-serif text-stone-800">{data.summaryTitle}</h2>
        <p className="text-stone-500 uppercase tracking-widest text-xs font-medium">{t.subtitle}</p>
      </div>

      {/* Tabs (Hidden on Print) */}
      <div className="flex justify-center gap-1 bg-stone-100 p-1 rounded-lg mx-auto max-w-md print:hidden">
        <button 
          onClick={() => setActiveTab('daily')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
            activeTab === 'daily' ? 'bg-white text-stone-800 shadow-sm' : 'text-stone-500 hover:text-stone-700'
          }`}
        >
          {t.tabDaily}
        </button>
        <button 
          onClick={() => setActiveTab('strategy')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
            activeTab === 'strategy' ? 'bg-white text-stone-800 shadow-sm' : 'text-stone-500 hover:text-stone-700'
          }`}
        >
          {t.tabStrategy}
        </button>
      </div>

      {/* CONTENT AREA */}
      <div className="print:block">
        
        {/* --- TAB 1: DAILY PROTOCOL --- */}
        <div className={`${activeTab === 'daily' ? 'block' : 'hidden'} print:block print:mb-8`}>
          <DiagnosisSection />
          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-6">
              <h3 className="font-serif text-xl text-stone-800 flex items-center gap-2">
                <span>🌞</span> {t.sectionRoutine}
              </h3>

              {/* AM Routine */}
              <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-amber-200"></div>
                <h4 className="font-serif text-lg text-stone-800 mb-5 pl-2">{t.am}</h4>
                <div className="space-y-5">
                  {(data.dailyRoutine?.am || []).map((step, i) => (
                    <div key={i} className="flex gap-4 group">
                      <div className="w-6 h-6 rounded-full bg-stone-100 text-stone-500 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </div>
                      <WithTooltip content={step.benefit}>
                        <div className="hover:bg-stone-50 p-1 rounded transition-colors -ml-1">
                          <div className="font-semibold text-stone-800 text-sm">{step.stepName}</div>
                          <div className="text-sm text-stone-500 mt-1 leading-relaxed">{step.description}</div>
                        </div>
                      </WithTooltip>
                    </div>
                  ))}
                </div>
              </div>

              {/* PM Routine */}
              <div className="bg-stone-800 p-6 rounded-xl border border-stone-800 shadow-sm relative overflow-hidden text-stone-100">
                <div className="absolute top-0 left-0 w-1 h-full bg-indigo-400"></div>
                <h4 className="font-serif text-lg text-white mb-5 pl-2">{t.pm}</h4>
                <div className="space-y-5">
                  {(data.dailyRoutine?.pm || []).map((step, i) => (
                    <div key={i} className="flex gap-4 group">
                      <div className="w-6 h-6 rounded-full bg-stone-700 text-stone-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </div>
                      <WithTooltip content={step.benefit}>
                         <div className="hover:bg-stone-700/50 p-1 rounded transition-colors -ml-1">
                            <div className="font-semibold text-stone-50 text-sm">{step.stepName}</div>
                            <div className="text-sm text-stone-400 mt-1 leading-relaxed">{step.description}</div>
                         </div>
                      </WithTooltip>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6">
              <h3 className="font-serif text-xl text-stone-800 flex items-center gap-2">
                <span>🧴</span> {t.sectionProducts}
              </h3>
              <ProductCard 
                title={t.keep} 
                items={(data.productAudit || []).filter(p => p.category === 'KEEP')}
                colorClass="bg-sage-100/40"
                borderColor="border-sage-200"
              />
              <ProductCard 
                title={t.add} 
                items={(data.productAudit || []).filter(p => p.category === 'ADD')}
                colorClass="bg-blue-50/50"
                borderColor="border-blue-100"
              />
              <ProductCard 
                title={t.caution} 
                items={(data.productAudit || []).filter(p => ['STOP', 'USE_SOMETIMES'].includes(p.category))}
                colorClass="bg-amber-50/50"
                borderColor="border-amber-100"
              />
            </div>
          </div>
        </div>

        {/* --- TAB 2: STRATEGY --- */}
        <div className={`${activeTab === 'strategy' ? 'block' : 'hidden'} print:block print:break-before-page`}>
          <div className="grid lg:grid-cols-2 gap-8">
            
            {/* Weekly Rhythm */}
            <div className="lg:col-span-2 bg-white rounded-xl border border-stone-200 p-6 shadow-sm">
               <h3 className="font-serif text-xl text-stone-800 mb-4 flex items-center gap-2">
                <span>📅</span> {t.sectionWeekly}
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[600px]">
                  <thead>
                    <tr className="text-left text-stone-400 border-b border-stone-100">
                      <th className="pb-3 pl-2 font-medium w-24">Day</th>
                      <th className="pb-3 font-medium w-32">Focus</th>
                      <th className="pb-3 font-medium">Routine Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-50">
                    {(data.weeklyRhythm || []).map((d, i) => (
                      <tr key={i} className="group hover:bg-stone-50 transition-colors">
                        <td className="py-3 pl-2 font-bold text-stone-800">{d.day}</td>
                        <td className="py-3">
                          <span className="inline-block px-2 py-1 rounded bg-stone-100 text-stone-600 text-xs uppercase tracking-wide font-medium">
                            {d.focus}
                          </span>
                        </td>
                        <td className="py-3 text-stone-600">
                          <WithTooltip content={d.reason}>
                             <span className="hover:text-stone-900 border-b border-dashed border-stone-300 cursor-help">{d.details}</span>
                          </WithTooltip>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Professional Treatments */}
            <div className="bg-white rounded-xl border border-stone-200 p-6 shadow-sm flex flex-col h-full">
              <h3 className="font-serif text-xl text-stone-800 mb-4 flex items-center gap-2">
                <span>🚑</span> {t.sectionTreatments}
              </h3>

              {data.proTreatmentSuggestions && data.proTreatmentSuggestions.length > 0 && (
                <div className="mb-6 bg-purple-50 p-4 rounded-lg border border-purple-100">
                  <h4 className="font-semibold text-purple-900 text-sm mb-2 uppercase tracking-wide">{t.proTipsHeader}</h4>
                  <ul className="space-y-2">
                    {data.proTreatmentSuggestions.map((suggestion, i) => (
                      <li key={i} className="text-sm text-purple-800 flex gap-2">
                        <span>•</span>
                        <WithTooltip content={suggestion.reason}>
                           <span className="border-b border-dashed border-purple-200 hover:border-purple-400 cursor-help">{suggestion.name}</span>
                        </WithTooltip>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space-y-4 flex-grow">
                <h4 className="font-medium text-stone-800 text-sm uppercase tracking-wide border-b border-stone-100 pb-2">{t.sopHeader}</h4>
                
                {data.treatmentSOP ? (
                  <div className="grid grid-cols-1 gap-4">
                    {[
                      { title: t.before, items: data.treatmentSOP.before },
                      { title: t.dayOf, items: data.treatmentSOP.dayOf },
                      { title: t.after, items: [...(data.treatmentSOP.daysAfter1to3 || []), ...(data.treatmentSOP.daysAfter4to7 || [])] }
                    ].map((section, idx) => (
                      <div key={idx} className="text-sm">
                        <span className="font-bold text-stone-700 block mb-1">{section.title}</span>
                        <ul className="list-disc pl-4 space-y-1 text-stone-500">
                          {(section.items || []).map((item, k) => (
                            <li key={k}>
                              <WithTooltip content={item.reason}>
                                <span className="hover:text-stone-800 cursor-help">{item.action}</span>
                              </WithTooltip>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-stone-400 italic">No specific protocol generated.</p>
                )}
              </div>
            </div>

            {/* Relax Routine */}
            <div className="bg-gradient-to-br from-stone-50 to-stone-100 rounded-xl border border-stone-200 p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-xl text-stone-800 mb-2 flex items-center gap-2">
                  <span>🧘</span> {t.sectionRelax}
                </h3>
                {data.relaxRoutine ? (
                  <>
                    <h4 className="font-medium text-lg text-stone-700 mb-1">{data.relaxRoutine.title}</h4>
                    <p className="text-sm text-stone-400 font-mono mb-6">{data.relaxRoutine.duration}</p>
                    <ul className="space-y-3 mb-6">
                      {(data.relaxRoutine.steps || []).map((step, i) => (
                        <li key={i} className="text-sm text-stone-600 flex gap-3 items-start">
                          <div className="w-1.5 h-1.5 rounded-full bg-stone-400 mt-1.5 shrink-0"></div>
                          <span className="leading-relaxed">{step}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : <p>Loading...</p>}
              </div>
              
              {data.relaxRoutine && (
                <div className="bg-white/50 p-3 rounded-lg border border-stone-100 mt-4">
                   <p className="text-xs text-stone-500 italic">
                     <span className="font-semibold not-italic text-stone-600">{t.why}</span> {data.relaxRoutine.benefit}
                   </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Refinement Section (No Print) */}
      <div className="max-w-2xl mx-auto mt-12 pt-8 border-t border-stone-200 no-print">
        <h3 className="font-serif text-lg text-stone-800 mb-3">{t.refineTitle}</h3>
        <div className="flex gap-2">
          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder={t.refinePlaceholder}
            className="flex-grow p-3 border border-stone-300 rounded-lg text-sm focus:ring-2 focus:ring-stone-400 outline-none h-20 bg-white"
          />
          <Button 
            onClick={() => onRefine(feedback)} 
            disabled={!feedback.trim()}
            className="h-20"
          >
            {t.refineBtn}
          </Button>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="flex gap-4 justify-center pt-8 no-print pb-12">
        <Button onClick={onReset} variant="outline">{t.reset}</Button>
        <Button onClick={handlePrint}>{t.print}</Button>
      </div>

    </div>
  );
};