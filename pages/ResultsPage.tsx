import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { InterviewSessionData } from '../types';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';

const ResultsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [session, setSession] = useState<InterviewSessionData | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('career_pilot_sessions');
    if (saved) {
      const data: InterviewSessionData[] = JSON.parse(saved);
      const found = data.find(s => s.config.id === id);
      if (found) setSession(found);
    }
  }, [id]);

  if (!session || !session.evaluation) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="bg-slate-900/50 backdrop-blur-md p-8 rounded-3xl border border-white/10 flex items-center space-x-4">
          <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-indigo-200 font-medium tracking-wide">Loading evaluation data...</p>
        </div>
      </div>
    );
  }

  const evalData = session.evaluation;
  
  // Transform scores for chart
  const scoresData = Object.entries(evalData)
    .filter(([key]) => typeof evalData[key as keyof typeof evalData] === 'object' && key !== 'recruiterSummary')
    .map(([key, val]: [string, any]) => ({
      dimension: key.replace(/([A-Z])/g, ' $1').trim(),
      score: val.score || 0
    }));

  const overallPercent = Math.round(evalData.overallScore * 10);

  return (
    <div className="max-w-7xl mx-auto space-y-10 pb-20 pt-4 animate-fadeIn text-slate-50 relative z-10">
      {/* Background glow */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[20%] right-[10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full mix-blend-screen filter blur-[150px]"></div>
        <div className="absolute bottom-[10%] left-[10%] w-[600px] h-[600px] bg-purple-600/10 rounded-full mix-blend-screen filter blur-[150px]"></div>
      </div>

      <header className="bg-slate-900/60 backdrop-blur-xl p-10 rounded-[2.5rem] border border-white/10 shadow-2xl flex flex-col md:flex-row items-center gap-10">
        <div className="relative w-40 h-40 flex-shrink-0 group">
          <div className="absolute inset-0 bg-indigo-500 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
          <svg className="w-full h-full transform -rotate-90 relative z-10">
            <circle cx="80" cy="80" r="72" stroke="currentColor" strokeWidth="10" fill="transparent" className="text-slate-800" />
            <circle 
              cx="80" cy="80" r="72" stroke="currentColor" strokeWidth="10" fill="transparent" 
              strokeDasharray={452}
              strokeDashoffset={452 - (452 * overallPercent) / 100}
              className={`${overallPercent > 80 ? 'text-emerald-400' : overallPercent > 50 ? 'text-indigo-400' : 'text-red-400'} transition-all duration-1500 drop-shadow-[0_0_10px_currentColor]`}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center relative z-20">
            <span className="text-4xl font-black text-white drop-shadow-md">{overallPercent}%</span>
            <span className="text-[10px] text-indigo-300 font-bold uppercase tracking-[0.2em] mt-1">Score</span>
          </div>
        </div>
        
        <div className="flex-grow text-center md:text-left space-y-4">
          <div className="flex flex-wrap justify-center md:justify-start gap-3">
            <span className="bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-bold px-3 py-1 rounded-lg uppercase tracking-wider shadow-inner">{session.config.type}</span>
            <span className="bg-purple-500/20 border border-purple-500/30 text-purple-300 text-xs font-bold px-3 py-1 rounded-lg uppercase tracking-wider shadow-inner">{session.config.experience}</span>
          </div>
          <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">{session.config.role} Evaluation</h1>
          <div className="bg-slate-950/50 p-4 rounded-2xl border border-white/5 relative inline-block">
            <div className="absolute -left-2 top-2 text-indigo-500/50 text-4xl">"</div>
            <p className="text-slate-300 italic leading-relaxed px-4 relative z-10 font-medium">{evalData.recruiterSummary}</p>
          </div>
        </div>
        
        <div className="flex-shrink-0 flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <button className="bg-slate-800 border border-white/10 hover:border-white/30 hover:bg-slate-700 px-6 py-3.5 rounded-2xl text-sm font-bold text-white transition-all flex items-center justify-center shadow-lg">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            Export PDF
          </button>
          <Link to="/setup" className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3.5 rounded-2xl text-sm font-bold hover:from-blue-500 hover:to-indigo-500 transition-all shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)] flex items-center justify-center transform hover:scale-105">
            Retake Mock
          </Link>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          {/* Detailed Score breakdown */}
          <section className="bg-slate-900/60 backdrop-blur-xl p-8 rounded-[2rem] border border-white/10 shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
              Dimension Performance
            </h3>
            <div className="h-96 w-full pr-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={scoresData} layout="vertical" margin={{ left: 80, right: 20 }}>
                  <XAxis type="number" hide domain={[0, 10]} />
                  <YAxis type="category" dataKey="dimension" tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 11, fontWeight: 600 }} width={140} axisLine={false} tickLine={false} />
                  <Tooltip 
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }} 
                    contentStyle={{ backgroundColor: 'rgba(15,23,42,0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }} 
                  />
                  <Bar dataKey="score" radius={[0, 6, 6, 0]} barSize={24}>
                    {scoresData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.score > 8 ? '#34d399' : entry.score > 5 ? '#818cf8' : '#fb7185'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Transcript Snippet */}
          <section className="bg-slate-900/60 backdrop-blur-xl p-8 rounded-[2rem] border border-white/10 shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
              Interview Transcript
            </h3>
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-4 custom-scrollbar">
              {session.chatHistory.map((turn, i) => (
                <div key={i} className="flex gap-4 p-5 rounded-2xl bg-slate-950/40 border border-white/5 hover:border-indigo-500/30 transition-colors">
                  <div className={`w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center font-black text-xs shadow-inner ${turn.role === 'interviewer' ? 'bg-slate-800 text-slate-400 border border-white/10' : 'bg-gradient-to-br from-indigo-500 to-blue-600 text-white shadow-indigo-500/30'}`}>
                    {turn.role === 'interviewer' ? 'AI' : 'YOU'}
                  </div>
                  <div>
                    <p className="text-sm text-slate-300 leading-relaxed font-medium">{turn.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar: Feedback */}
        <div className="lg:col-span-4 space-y-6">
          <h3 className="text-2xl font-bold text-white px-2 flex items-center gap-3">
            <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            Actionable Insights
          </h3>
          <div className="space-y-4 max-h-[1000px] overflow-y-auto pr-2 custom-scrollbar">
            {scoresData.map((d, idx) => {
              const key = Object.keys(evalData).find(k => k.replace(/([A-Z])/g, ' $1').trim().toLowerCase() === d.dimension.toLowerCase());
              if (!key) return null;
              const detail = evalData[key as keyof typeof evalData] as any;
              if (typeof detail !== 'object' || !detail.feedback) return null;

              return (
                <div key={idx} className="bg-slate-900/60 backdrop-blur-xl p-6 rounded-[2rem] border border-white/10 shadow-xl space-y-4 hover:bg-slate-800/80 transition-all duration-300 group">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-white text-base capitalize leading-tight group-hover:text-indigo-300 transition-colors">{d.dimension}</h4>
                    <span className={`text-xs font-black px-3 py-1 rounded-lg border ${detail.score > 8 ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : detail.score > 5 ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'}`}>
                      {detail.score}/10
                    </span>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">{detail.feedback}</p>
                  <div className="bg-amber-500/10 p-4 rounded-2xl border border-amber-500/20 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-amber-500"></div>
                    <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block mb-2">Growth Tip</span>
                    <p className="text-xs text-amber-200/80 italic font-medium">{detail.suggestion}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;
