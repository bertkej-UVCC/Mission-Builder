
import React, { useState } from 'react';
import { Step, MissionData, MissionVariation } from './types';
import { STEP_INFO } from './constants';
import { synthesizeMission } from './services/geminiService';
import StepCard from './components/StepCard';
import MissionResult from './components/MissionResult';
import PhotoUpload from './components/PhotoUpload';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<Step>(Step.INTRO);
  const [missionData, setMissionData] = useState<MissionData>({
    commitment: "",
    competence: "",
    opportunity: "",
    profileImage: undefined
  });
  const [variations, setVariations] = useState<MissionVariation[]>([]);
  const [loadingMessage, setLoadingMessage] = useState("Gathering your thoughts...");

  const updateData = (key: keyof MissionData, val: any) => {
    setMissionData(prev => ({ ...prev, [key]: val }));
  };

  const handleSynthesize = async () => {
    setCurrentStep(Step.SYNTHESIZING);
    setLoadingMessage("Connecting your passions...");
    
    try {
      await new Promise(r => setTimeout(r, 800));
      setLoadingMessage("Drafting your mission...");
      
      const result = await synthesizeMission(missionData);
      setVariations(result.variations);
      setCurrentStep(Step.RESULTS);
    } catch (err) {
      alert("Something went wrong. Please try again.");
      setCurrentStep(Step.OPPORTUNITY);
    }
  };

  const getProgress = () => {
    switch(currentStep) {
      case Step.INTRO: return 0;
      case Step.PHOTO: return 15;
      case Step.COMMITMENT: return 35;
      case Step.COMPETENCE: return 55;
      case Step.OPPORTUNITY: return 75;
      case Step.SYNTHESIZING: return 90;
      case Step.RESULTS: return 100;
      default: return 0;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header / Nav */}
      <header className="p-6 flex items-center justify-between no-print">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center text-white font-bold shadow-lg">
            M
          </div>
          <span className="font-bold text-xl text-gray-800 tracking-tight">Mission Architect</span>
        </div>
        
        {currentStep !== Step.INTRO && currentStep !== Step.RESULTS && (
          <div className="w-48 bg-gray-100 h-2 rounded-full overflow-hidden">
            <div 
              className="h-full gradient-bg transition-all duration-700 ease-out" 
              style={{ width: `${getProgress()}%` }}
            />
          </div>
        )}
      </header>

      <main className="flex-1 flex flex-col justify-center py-12">
        {currentStep === Step.INTRO && (
          <div className="max-w-4xl mx-auto px-6 text-center animate-in fade-in zoom-in duration-700">
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6 leading-tight">
              Design Your <span className="text-indigo-600">Learning Legacy</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Every great journey starts with a purpose. In a few simple steps, we'll help you craft a personal mission statement and a certificate to keep.
            </p>
            <button
              onClick={() => setCurrentStep(Step.PHOTO)}
              className="px-12 py-5 gradient-bg text-white font-bold text-xl rounded-2xl shadow-2xl hover:scale-105 transition-transform active:scale-95"
            >
              Start Building
            </button>
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              {[
                { title: "Your Photo", desc: "Personalize your final certificate with a picture." },
                { title: "Your Story", desc: "Answer 3 questions about your why, strengths, and goals." },
                { title: "Your Mission", desc: "Get an AI-crafted mission statement to guide you." }
              ].map((item, i) => (
                <div key={i} className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold mb-3">{i+1}</div>
                  <h3 className="font-bold text-gray-800 mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentStep === Step.PHOTO && (
          <PhotoUpload
            image={missionData.profileImage}
            onUpload={(base64) => updateData('profileImage', base64)}
            onNext={() => setCurrentStep(Step.COMMITMENT)}
            onBack={() => setCurrentStep(Step.INTRO)}
          />
        )}

        {currentStep === Step.COMMITMENT && (
          <StepCard
            {...STEP_INFO.commitment}
            value={missionData.commitment}
            onChange={(val) => updateData('commitment', val)}
            onNext={() => setCurrentStep(Step.COMPETENCE)}
            onBack={() => setCurrentStep(Step.PHOTO)}
            isFirst={false}
          />
        )}

        {currentStep === Step.COMPETENCE && (
          <StepCard
            {...STEP_INFO.competence}
            value={missionData.competence}
            onChange={(val) => updateData('competence', val)}
            onNext={() => setCurrentStep(Step.OPPORTUNITY)}
            onBack={() => setCurrentStep(Step.COMMITMENT)}
          />
        )}

        {currentStep === Step.OPPORTUNITY && (
          <StepCard
            {...STEP_INFO.opportunity}
            value={missionData.opportunity}
            onChange={(val) => updateData('opportunity', val)}
            onNext={handleSynthesize}
            onBack={() => setCurrentStep(Step.COMPETENCE)}
          />
        )}

        {currentStep === Step.SYNTHESIZING && (
          <div className="flex flex-col items-center justify-center animate-pulse">
            <div className="w-20 h-20 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-6"></div>
            <p className="text-2xl font-bold text-gray-800">{loadingMessage}</p>
          </div>
        )}

        {currentStep === Step.RESULTS && (
          <MissionResult 
            variations={variations} 
            missionData={missionData}
            onReset={() => {
              setMissionData({ commitment: "", competence: "", opportunity: "", profileImage: undefined });
              setCurrentStep(Step.INTRO);
            }} 
          />
        )}
      </main>

      <footer className="p-8 text-center text-gray-400 text-sm no-print">
        <p>&copy; {new Date().getFullYear()} Mission Architect for Students. Powered by Gemini.</p>
      </footer>
    </div>
  );
};

export default App;
