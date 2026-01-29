
import React from 'react';

interface Props {
  onStart: () => void;
}

const Welcome: React.FC<Props> = ({ onStart }) => {
  return (
    <div className="animate-fadeIn">
      <div className="relative h-[480px] overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2000&auto=format&fit=crop" 
          alt="Minimalist Luxury Loft" 
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-10">
          <div>
            <h1 className="text-white text-3xl font-bold leading-snug mb-3 tracking-wide">
              自分らしく、<br />
              深く、休息する旅。
            </h1>
            <p className="text-white/80 text-xs font-light tracking-widest leading-relaxed uppercase">
              Modern Luxury Self-Service Stay
            </p>
          </div>
        </div>
      </div>

      <div className="p-10 -mt-6 bg-[#FDFCFB] rounded-t-[40px] relative z-10">
        <div className="mb-10 text-center">
          <h2 className="text-stone-400 text-[10px] font-bold tracking-[0.2em] uppercase mb-4">Introduction</h2>
          <p className="text-stone-800 text-sm font-light leading-loose">
            favは、広々としたキッチンやサウナを備えた<br />
            「暮らすように泊まる」ための拠点。<br />
            あなたに最適な滞在プランを診断しましょう。
          </p>
        </div>

        <button 
          onClick={onStart}
          className="w-full luxury-slate text-white py-5 rounded-full font-medium tracking-[0.1em] shadow-2xl active:scale-[0.98] transition-all"
        >
          診断をはじめる
        </button>

        <div className="mt-12 flex justify-center gap-2">
            <div className="w-1 h-1 rounded-full bg-stone-900"></div>
            <div className="w-1 h-1 rounded-full bg-stone-200"></div>
            <div className="w-1 h-1 rounded-full bg-stone-200"></div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
