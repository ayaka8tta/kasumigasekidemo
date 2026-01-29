
import React from 'react';

interface Props {
  status: any;
  onCheckIn: () => void;
}

const Dashboard: React.FC<Props> = ({ status, onCheckIn }) => {
  return (
    <div className="animate-fadeIn p-6">
      {/* Luxury Membership Card */}
      <div className="relative h-56 w-full luxury-slate rounded-[32px] p-8 text-white overflow-hidden shadow-2xl mb-10 group">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/20 to-transparent"></div>
        
        <div className="relative z-10 h-full flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] tracking-[0.2em] font-bold opacity-40 uppercase mb-1">Status Level</p>
              <p className="text-xs font-medium tracking-widest text-stone-200">GOLD MEMBER</p>
            </div>
            <div className="text-2xl opacity-60">✦</div>
          </div>
          
          <div>
            <p className="text-[10px] tracking-[0.2em] font-bold opacity-40 uppercase mb-1">Available Credits</p>
            <div className="flex items-baseline gap-2">
              <p className="text-4xl font-light font-sans tracking-tight">{status.points.toLocaleString()}</p>
              <p className="text-[10px] font-bold opacity-40 tracking-widest uppercase">PTS</p>
            </div>
          </div>
        </div>
      </div>

      {/* Discovery Section */}
      <div className="mb-10">
        <h3 className="text-[10px] font-bold text-stone-400 uppercase tracking-[0.2em] mb-6 px-2">Stocked Preferences</h3>
        <div className="flex flex-wrap gap-2 px-2">
          {status.tags.map((tag: string, i: number) => (
            <span key={i} className="text-[11px] bg-white border border-stone-100 text-stone-500 px-4 py-2 rounded-xl premium-shadow font-medium tracking-wide">
              #{tag}
            </span>
          ))}
          {status.tags.length === 0 && <span className="text-xs text-stone-300 italic">旅のスタイルをストックしましょう。</span>}
        </div>
      </div>

      {/* Daily Engagement */}
      <div className="mb-12">
        <div className="flex justify-between items-end mb-6 px-2">
           <h3 className="text-[10px] font-bold text-stone-400 uppercase tracking-[0.2em]">Curation Mission</h3>
           <span className="text-[10px] luxury-text-oak font-bold tracking-widest">VIEW ALL</span>
        </div>
        
        <div className="space-y-4">
          <div className="bg-white p-5 rounded-3xl border border-stone-50 premium-shadow flex items-center justify-between group active:scale-[0.98] transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-stone-50 rounded-2xl flex items-center justify-center text-xl grayscale group-hover:grayscale-0 transition-all">🎞️</div>
              <div>
                <p className="text-xs font-bold text-stone-800 tracking-tight">滞在の思い出を記録</p>
                <p className="text-[10px] text-stone-400 mt-1 tracking-widest">+50 pts</p>
              </div>
            </div>
            <div className="w-8 h-8 rounded-full border border-stone-100 flex items-center justify-center text-stone-300">→</div>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-stone-50 premium-shadow flex items-center justify-between group active:scale-[0.98] transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-stone-50 rounded-2xl flex items-center justify-center text-xl grayscale group-hover:grayscale-0 transition-all">💆</div>
              <div>
                <p className="text-xs font-bold text-stone-800 tracking-tight">サウナ体験後の感想</p>
                <p className="text-[10px] text-stone-400 mt-1 tracking-widest">+100 pts</p>
              </div>
            </div>
            <div className="w-8 h-8 rounded-full border border-stone-100 flex items-center justify-center text-stone-300">→</div>
          </div>
        </div>
      </div>

      {/* Demo Section */}
      <div className="mt-16 pb-12">
        <div className="p-8 bg-stone-50 border border-stone-100 rounded-[32px] text-center">
          <p className="text-[10px] text-stone-400 font-bold uppercase tracking-[0.2em] mb-4">Post-Stay Access</p>
          <p className="text-stone-500 text-xs mb-8 leading-loose font-light px-4">
            宿泊された方のみが参加できる<br />
            特別な体験をご用意しています。
          </p>
          <button 
            onClick={onCheckIn}
            className="w-full bg-white border border-stone-200 text-stone-800 py-4 rounded-2xl text-[11px] font-bold tracking-[0.1em] shadow-sm"
          >
            宿泊後の体験をデモする
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
