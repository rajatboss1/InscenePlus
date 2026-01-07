import React from 'react';

interface Goal {
  id: number;
  title: string;
  description: string;
  status: 'completed' | 'active' | 'locked';
}

interface GoalTrackerProps {
  influencer: {
    name: string;
    avatar: string;
    theme: 'blue' | 'pink' | 'purple';
    role: string;
    metricName: string;
    progress: number;
    note: string;
    goals: Goal[];
  };
  onClose: () => void;
  onChat: (intro: string, hook: string) => void;
}

const GoalTracker: React.FC<GoalTrackerProps> = ({ influencer, onClose, onChat }) => {
  const accentColor = influencer.theme === 'blue' ? '#3b82f6' : influencer.theme === 'pink' ? '#ec4899' : '#a855f7';
  const shadowColor = influencer.theme === 'blue' ? 'rgba(59, 130, 246, 0.5)' : influencer.theme === 'pink' ? 'rgba(236, 72, 153, 0.5)' : 'rgba(168, 85, 247, 0.5)';

  return (
    <div className="fixed inset-0 z-[1100] bg-black/80 backdrop-blur-3xl flex flex-col animate-fade-in">
      {/* Header */}
      <div className="px-6 py-12 flex items-center justify-between border-b border-white/5">
         <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full p-0.5 border-2" style={{ borderColor: accentColor }}>
               <img src={influencer.avatar} className="w-full h-full rounded-full object-cover" />
            </div>
            <div>
               <h2 className="text-xl font-black italic uppercase tracking-tighter leading-none">{influencer.name}'s Journey</h2>
               <p className="text-[9px] font-black tracking-widest uppercase opacity-40 mt-1">{influencer.role}</p>
            </div>
         </div>
         <button onClick={onClose} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 active:scale-90 transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
         </button>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-8 hide-scrollbar">
         {/* Main Progress */}
         <div className="bg-white/5 rounded-3xl p-6 border border-white/10 mb-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 blur-[80px] opacity-20 transition-all group-hover:opacity-40" style={{ backgroundColor: accentColor }} />
            
            <div className="flex justify-between items-end mb-4">
               <div>
                  <p className="text-[10px] font-black tracking-widest uppercase opacity-40 mb-1">{influencer.metricName}</p>
                  <p className="text-4xl font-black italic tracking-tighter" style={{ color: accentColor }}>{influencer.progress}%</p>
               </div>
               <div className="text-right">
                  <p className="text-[8px] font-bold uppercase tracking-widest opacity-20">Level 02</p>
                  <p className="text-[10px] font-black uppercase tracking-tight">Rising Star</p>
               </div>
            </div>

            <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden mb-6">
               <div className="h-full transition-all duration-1000 ease-out" style={{ width: `${influencer.progress}%`, backgroundColor: accentColor, boxShadow: `0 0 15px ${shadowColor}` }} />
            </div>

            <p className="text-[11px] font-medium italic opacity-60 leading-relaxed text-slate-300">
               "{influencer.note}"
            </p>
         </div>

         {/* Goal Timeline */}
         <div className="flex flex-col gap-4">
            <p className="text-[10px] font-black tracking-[0.3em] uppercase opacity-30 px-2">Narrative Milestones</p>
            {influencer.goals.map((goal, idx) => (
               <div 
                key={idx} 
                className={`flex items-start gap-4 p-5 rounded-3xl border transition-all duration-300 ${
                    goal.status === 'completed' ? 'bg-white/10 border-white/20' : 
                    goal.status === 'active' ? 'bg-white/5 border-white/10 scale-[1.02] shadow-xl' : 
                    'bg-transparent border-white/5 opacity-40 grayscale'
                }`}
               >
                  <div className={`mt-1 w-6 h-6 rounded-full flex items-center justify-center shrink-0 border-2 ${
                    goal.status === 'completed' ? 'bg-white border-white' : 
                    goal.status === 'active' ? 'border-dashed' : 'border-white/10'
                  }`} style={goal.status === 'active' ? { borderColor: accentColor } : {}}>
                     {goal.status === 'completed' ? (
                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-black"><path d="M20.285 2l-11.285 11.567-5.286-5.011-3.714 3.716 9 8.728 15-15.285z" /></svg>
                     ) : goal.status === 'active' ? (
                        <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: accentColor }} />
                     ) : (
                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3 text-white/20"><path d="M12 15a3 3 0 100-6 3 3 0 000 6z" /><path fillRule="evenodd" d="M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.471-5.705 7.697-10.677 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 010-1.113zM17.25 12a5.25 5.25 0 11-10.5 0 5.25 5.25 0 0110.5 0z" clipRule="evenodd" /></svg>
                     )}
                  </div>
                  <div>
                     <h4 className={`text-sm font-black uppercase tracking-tight ${goal.status === 'completed' ? 'text-white' : goal.status === 'active' ? 'text-white' : 'text-white/40'}`}>
                        {goal.title}
                     </h4>
                     <p className="text-[11px] opacity-40 mt-1 leading-tight">{goal.description}</p>
                     {goal.status === 'active' && (
                        <button 
                            onClick={() => onChat(`Hey ${influencer.name}, let's finish the ${goal.title} part!`, `Working on goal: ${goal.title}`)}
                            className="mt-4 px-4 py-2 rounded-full bg-white text-black text-[9px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all"
                        >
                            Start Scene
                        </button>
                     )}
                  </div>
               </div>
            ))}
         </div>
      </div>

      {/* Footer CTA */}
      <div className="p-8 border-t border-white/5">
         <button 
            onClick={() => onChat(`Hi ${influencer.name}, just checking in on my progress!`, `Profile check-in`)}
            className="w-full py-5 rounded-[2rem] text-sm font-black uppercase tracking-[0.2em] shadow-2xl transition-all active:scale-[0.98] flex items-center justify-center gap-3 overflow-hidden relative group"
            style={{ backgroundColor: accentColor }}
         >
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M4.848 2.771A49.144 49.144 0 0112 2.25c2.43 0 4.817.178 7.152.521 1.282.188 2.248 1.295 2.248 2.59v11.94c0 1.295-.966 2.402-2.248 2.59a48.754 48.754 0 01-3.042.348c-.604.048-1.2.073-1.796.073-.603 0-1.202-.025-1.804-.073l-4.71 4.71a.75.75 0 01-1.28-.53V19.95a48.556 48.556 0 01-2.422-.294C3.81 19.468 2.844 18.361 2.844 17.066V5.361c0-1.295.966-2.402 2.248-2.59z" /></svg>
            Chat with {influencer.name}
         </button>
      </div>
      <style>{`.hide-scrollbar::-webkit-scrollbar { display: none; }`}</style>
    </div>
  );
};

export default GoalTracker;