import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { InterviewSessionData } from '../types';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';

const Dashboard: React.FC = () => {
  const [sessions, setSessions] = useState<InterviewSessionData[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('career_pilot_sessions');
    if (saved) {
      setSessions(JSON.parse(saved));
    }
  }, []);

  const getStats = () => {
    if (sessions.length === 0) return null;
    const completed = sessions.filter(s => s.status === 'completed' && s.evaluation);
    if (completed.length === 0) return null;

    const avgScore = completed.reduce((acc, s) => acc + (s.evaluation?.overallScore || 0), 0) / completed.length;
    
    // Skill gap analysis
    const skillsData = [
      { subject: 'Technical', A: 85, fullMark: 100 },
      { subject: 'Behavioral', A: 70, fullMark: 100 },
      { subject: 'Communication', A: 90, fullMark: 100 },
      { subject: 'Leadership', A: 65, fullMark: 100 },
      { subject: 'Problem Solving', A: 80, fullMark: 100 },
    ];

    return { avgScore, skillsData };
  };

  const stats = getStats();

  return (
    <div className="space-y-12 animate-fadeIn relative z-10 text-white">
      {/* Hero Section */}
      <header className="relative overflow-hidden rounded-3xl p-10 flex flex-col md:flex-row md:items-center justify-between gap-8 border border-white/10 shadow-2xl bg-gradient-to-br from-indigo-900/80 via-purple-900/60 to-slate-900/90 backdrop-blur-xl">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center space-x-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6 backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="text-sm font-medium text-emerald-100">AI Engine Ready</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-purple-200 mb-4 tracking-tight">
            Elevate Your Career
          </h1>
          <p className="text-lg text-indigo-100/80 leading-relaxed font-light">
            Experience hyper-realistic mock interviews powered by advanced AI. Analyze your skills, track your progress, and land your dream job with confidence.
          </p>
        </div>
        
        <div className="relative z-10 flex-shrink-0">
          <Link 
            to="/setup" 
            className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-300 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl hover:from-blue-500 hover:to-indigo-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(79,70,229,0.4)] overflow-hidden"
          >
            <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-black"></span>
            <span className="relative flex items-center gap-2">
              Start Mock Interview
              <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
            </span>
          </Link>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-slate-900/50 backdrop-blur-lg p-8 rounded-3xl border border-white/10 shadow-xl flex flex-col justify-center items-center group hover:bg-slate-900/70 transition-all duration-500">
          <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-4 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-500">
            <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </div>
          <span className="text-sm font-semibold text-indigo-300 uppercase tracking-widest mb-2">Overall Readiness</span>
          <div className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-400 my-2 drop-shadow-sm">
            {stats ? Math.round(stats.avgScore * 10) : 0}<span className="text-4xl text-slate-500">%</span>
          </div>
          <div className="w-full bg-slate-800 h-3 rounded-full mt-6 overflow-hidden border border-white/5">
            <div 
              className="bg-gradient-to-r from-blue-500 to-indigo-400 h-full rounded-full transition-all duration-1500 ease-out relative" 
              style={{ width: `${stats ? stats.avgScore * 10 : 0}%` }}
            >
              <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
            </div>
          </div>
        </div>

        <div className="bg-slate-900/50 backdrop-blur-lg p-8 rounded-3xl border border-white/10 shadow-xl md:col-span-2 hover:bg-slate-900/70 transition-all duration-500">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
            <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            Skill Dimension Analysis
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={stats?.skillsData || []}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 12, fontWeight: 500 }} />
                <Radar name="Candidate" dataKey="A" stroke="#818cf8" strokeWidth={3} fill="url(#colorUv)" fillOpacity={0.6} />
                <defs>
                  <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#818cf8" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#c084fc" stopOpacity={0.4}/>
                  </linearGradient>
                </defs>
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Sessions */}
      <section className="pt-8">
        <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            Recent Sessions
          </h2>
          <button className="text-indigo-400 text-sm font-semibold hover:text-white transition-colors flex items-center gap-1">
            View All History <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
          </button>
        </div>
        
        {sessions.length === 0 ? (
          <div className="bg-slate-900/40 backdrop-blur-md rounded-3xl border border-dashed border-white/20 p-16 text-center">
            <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
              <svg className="w-10 h-10 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">No Interviews Yet</h3>
            <p className="text-slate-400 font-medium max-w-md mx-auto">Your interview history will appear here. Start your first AI mock interview to generate your personalized readiness profile.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sessions.map((session) => (
              <Link 
                key={session.config.id} 
                to={`/results/${session.config.id}`}
                className="group bg-slate-900/60 backdrop-blur-md p-6 rounded-3xl border border-white/10 hover:border-indigo-500/50 hover:bg-slate-800/80 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(79,70,229,0.15)] flex flex-col h-full"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-bold px-3 py-1.5 rounded-lg uppercase tracking-wider">
                    {session.config.type}
                  </div>
                  <span className="text-xs text-slate-500 font-medium">
                    {new Date(session.config.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                </div>
                
                <h4 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors mb-2">
                  {session.config.role}
                </h4>
                <p className="text-sm text-slate-400 mb-8 line-clamp-2">{session.config.category} • {session.config.experience}</p>
                
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/10">
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-500 uppercase tracking-widest font-semibold mb-1">Score</span>
                    <span className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-200">
                      {session.evaluation ? `${Math.round(session.evaluation.overallScore * 10)}%` : 'Pending'}
                    </span>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-slate-800 border border-white/5 flex items-center justify-center text-slate-400 group-hover:bg-indigo-500 group-hover:text-white group-hover:border-transparent transition-all duration-300">
                    <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </div>
              </Link>
            )).reverse()}
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
