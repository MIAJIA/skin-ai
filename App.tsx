import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { UploadStep } from './components/UploadStep';
import { QuestionnaireStep } from './components/QuestionnaireStep';
import { LoadingStep } from './components/LoadingStep';
import { ResultStep } from './components/ResultStep';
import { UserInput, SkinMapResponse, Language } from './types';
import { generateSkinMap } from './services/geminiService';

enum Step {
  UPLOAD = 0,
  DETAILS = 1,
  ANALYZING = 2,
  RESULT = 3,
  ERROR = 4
}

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<Step>(Step.UPLOAD);
  const [language, setLanguage] = useState<Language>('en');
  const [userInput, setUserInput] = useState<Partial<UserInput>>({});
  const [result, setResult] = useState<SkinMapResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>("");

  const handleUploadComplete = (faceFiles: File[], productFiles: File[]) => {
    setUserInput(prev => ({ ...prev, facePhotos: faceFiles, productPhotos: productFiles }));
    setCurrentStep(Step.DETAILS);
  };

  const handleQuestionnaireSubmit = async (data: Partial<UserInput>) => {
    const finalInput = { ...userInput, ...data, language } as UserInput;
    setUserInput(finalInput);
    runAnalysis(finalInput);
  };

  const runAnalysis = async (input: UserInput) => {
    setCurrentStep(Step.ANALYZING);
    try {
      const response = await generateSkinMap(input);
      setResult(response);
      setCurrentStep(Step.RESULT);
    } catch (err) {
      console.error(err);
      setErrorMsg(language === 'zh' 
        ? "分析出现问题，请重试。" 
        : "Something went wrong. Please try again."
      );
      setCurrentStep(Step.ERROR);
    }
  };

  const handleRefine = async (feedback: string) => {
    if (!feedback.trim()) return;
    const refinedInput = { ...userInput, refinementFeedback: feedback } as UserInput;
    setUserInput(refinedInput);
    runAnalysis(refinedInput);
  };

  const handleReset = () => {
    setUserInput({});
    setResult(null);
    setErrorMsg("");
    setCurrentStep(Step.UPLOAD);
  };

  return (
    <Layout language={language} setLanguage={setLanguage}>
      {currentStep === Step.UPLOAD && (
        <UploadStep onNext={handleUploadComplete} language={language} />
      )}
      
      {currentStep === Step.DETAILS && (
        <QuestionnaireStep 
          initialData={userInput} 
          onSubmit={handleQuestionnaireSubmit}
          onBack={() => setCurrentStep(Step.UPLOAD)}
          language={language}
        />
      )}

      {currentStep === Step.ANALYZING && <LoadingStep language={language} />}

      {currentStep === Step.RESULT && result && (
        <ResultStep 
          data={result} 
          onReset={handleReset} 
          onRefine={handleRefine}
          language={language} 
        />
      )}

      {currentStep === Step.ERROR && (
        <div className="text-center py-20">
          <div className="text-red-500 text-5xl mb-4">⚠️</div>
          <h2 className="text-xl font-medium text-stone-800 mb-2">{language === 'zh' ? "哎呀。" : "Oops."}</h2>
          <p className="text-stone-500 mb-6">{errorMsg}</p>
          <button 
            onClick={handleReset}
            className="px-6 py-2 bg-stone-800 text-white rounded-lg hover:bg-stone-700 transition"
          >
            {language === 'zh' ? "重试" : "Try Again"}
          </button>
        </div>
      )}
    </Layout>
  );
};

export default App;