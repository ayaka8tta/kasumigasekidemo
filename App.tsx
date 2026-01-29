
import React, { useState } from 'react';
import { AppStep, UserPreferences } from './types';
import Welcome from './components/Welcome';
import MissionQuestions from './components/MissionQuestions';
import MissionResult from './components/MissionResult';
import HotelDiagnosis from './components/HotelDiagnosis';
import Dashboard from './components/Dashboard';
import PostStay from './components/PostStay';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.WELCOME);
  const [preferences, setPreferences] = useState<UserPreferences>({
    timing: '',
    companion: '',
    nextSearch: ''
  });
  const [userStatus, setUserStatus] = useState({
    points: 1250,
    tags: [] as string[],
    hasCheckedIn: false,
    hasTakenGacha: false
  });

  const handleStartMission = () => setStep(AppStep.MISSION_QUESTIONS);

  const handleMissionComplete = (prefs: UserPreferences) => {
    setPreferences(prefs);
    const newTags = [prefs.companion, prefs.timing];
    setUserStatus(prev => ({ ...prev, tags: [...prev.tags, ...newTags] }));
    setStep(AppStep.MISSION_RESULT);
  };

  const handleGoToDiagnosis = () => setStep(AppStep.HOTEL_DIAGNOSIS);
  
  const handleDiagnosisComplete = (hotel: string) => {
    setUserStatus(prev => ({ ...prev, tags: [...prev.tags, `Interested in ${hotel}`] }));
    setStep(AppStep.DASHBOARD);
  };

  const handleSimulationCheckIn = () => {
    setUserStatus(prev => ({ ...prev, hasCheckedIn: true }));
    setStep(AppStep.POST_STAY_ACTION);
  };

  const renderStep = () => {
    switch (step) {
      case AppStep.WELCOME: return <Welcome onStart={handleStartMission} />;
      case AppStep.MISSION_QUESTIONS: return <MissionQuestions onComplete={handleMissionComplete} />;
      case AppStep.MISSION_RESULT: return <MissionResult preferences={preferences} onNext={handleGoToDiagnosis} />;
      case AppStep.HOTEL_DIAGNOSIS: return <HotelDiagnosis onComplete={handleDiagnosisComplete} />;
      case AppStep.DASHBOARD: return <Dashboard status={userStatus} onCheckIn={handleSimulationCheckIn} />;
      case AppStep.POST_STAY_ACTION: return <PostStay onReturn={() => setStep(AppStep.DASHBOARD)} />;
      default: return <Welcome onStart={handleStartMission} />;
    }
  };

  return (
    <div className="min-h-screen max-w-md mx-auto bg-[#FDFCFB] shadow-2xl relative flex flex-col font-light">
      <header className="py-6 px-8 bg-white/80 backdrop-blur-md border-b border-stone-100 flex justify-between items-center sticky top-0 z-50">
        <div className="text-2xl font-bold tracking-[0.2em] luxury-text-slate">fav</div>
        <div className="text-[10px] tracking-[0.15em] text-stone-400 font-bold uppercase">Membership</div>
      </header>

      <main className="flex-grow pb-24">
        {renderStep()}
      </main>

      {step === AppStep.DASHBOARD && (
        <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-stone-100 py-4 px-10 flex justify-between items-center z-50 premium-shadow">
          <button onClick={() => setStep(AppStep.DASHBOARD)} className="flex flex-col items-center gap-1">
             <div className="w-1.5 h-1.5 bg-stone-900 rounded-full"></div>
             <span className="text-[10px] text-stone-900 font-bold tracking-widest">HOME</span>
          </button>
          <button onClick={() => setStep(AppStep.HOTEL_DIAGNOSIS)} className="flex flex-col items-center gap-1 opacity-40">
             <div className="w-1.5 h-1.5 bg-transparent rounded-full"></div>
             <span className="text-[10px] text-stone-400 font-medium tracking-widest">STAY</span>
          </button>
          <button className="flex flex-col items-center gap-1 opacity-40">
             <div className="w-1.5 h-1.5 bg-transparent rounded-full"></div>
             <span className="text-[10px] text-stone-400 font-medium tracking-widest">MENU</span>
          </button>
        </nav>
      )}
    </div>
  );
};

export default App;
