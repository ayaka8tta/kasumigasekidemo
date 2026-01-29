
import React, { useState } from 'react';
import { UserPreferences } from '../types';

interface Props {
  onComplete: (prefs: UserPreferences) => void;
}

const MissionQuestions: React.FC<Props> = ({ onComplete }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<UserPreferences>({
    timing: '',
    companion: '',
    nextSearch: ''
  });

  const questions = [
    {
      id: 'timing',
      title: '旅のタイミングについて',
      subtitle: 'いつ頃、favでの滞在を計画されていますか？',
      options: ['週末のリフレッシュ', '大切な記念日の旅', '静かなワーケーション', 'まだ決まっていない']
    },
    {
      id: 'companion',
      title: '共に過ごす方について',
      subtitle: 'どなたと、この空間を共有したいですか？',
      options: ['自分一人の時間に', 'パートナーと二人で', '気心の知れた友人と', '家族・子どもと一緒に']
    },
    {
      id: 'nextSearch',
      title: '次のプランニング',
      subtitle: '具体的に旅先を探し始める時期はいつですか？',
      options: ['今すぐ検討したい', '2〜3ヶ月後の予定', '半年先のゆったりした計画', '未定']
    }
  ];

  const handleSelect = (option: string) => {
    const key = questions[currentIdx].id;
    const newAnswers = { ...answers, [key]: option };
    setAnswers(newAnswers);

    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      onComplete(newAnswers);
    }
  };

  const progressWidth = `${((currentIdx + 1) / questions.length) * 100}%`;

  return (
    <div className="p-10 min-h-screen flex flex-col animate-fadeIn bg-[#FDFCFB]">
      <div className="w-full bg-stone-100 h-[2px] mb-16 overflow-hidden">
        <div 
          className="luxury-slate h-full transition-all duration-700 ease-in-out" 
          style={{ width: progressWidth }}
        ></div>
      </div>

      <div className="flex-grow">
        <span className="text-stone-400 font-bold text-[10px] uppercase tracking-[0.3em] mb-4 block">Question 0{currentIdx + 1}</span>
        <h2 className="text-xl font-bold mb-2 tracking-tight luxury-text-slate">{questions[currentIdx].title}</h2>
        <p className="text-stone-400 text-xs font-light mb-12 tracking-wide">{questions[currentIdx].subtitle}</p>

        <div className="space-y-3">
          {questions[currentIdx].options.map((option) => (
            <button
              key={option}
              onClick={() => handleSelect(option)}
              className="w-full text-left p-6 border border-stone-100 bg-white rounded-2xl hover:border-stone-900 transition-all shadow-sm active:bg-stone-50 group"
            >
              <div className="flex justify-between items-center">
                <span className="text-[13px] text-stone-700 font-medium group-hover:text-stone-900">{option}</span>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity text-stone-400 text-xs">→</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 text-center">
        <p className="text-stone-300 text-[10px] font-bold tracking-widest uppercase italic">The essence of minimalist stay</p>
      </div>
    </div>
  );
};

export default MissionQuestions;
