import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { JobCategory, InterviewType, ExperienceLevel, CompanyType, InterviewConfig } from '../types';
import { JOB_ROLES_MAP, INTERVIEW_TYPES, EXPERIENCE_LEVELS, COMPANY_TYPES } from '../constants';

interface Props {
  setConfig: (config: InterviewConfig) => void;
}

const InterviewSetup: React.FC<Props> = ({ setConfig }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    category: JobCategory.SOFTWARE_IT,
    role: JOB_ROLES_MAP[JobCategory.SOFTWARE_IT][0],
    type: InterviewType.TECHNICAL,
    experience: ExperienceLevel.ENTRY,
    companyType: CompanyType.MNC,
    resumeText: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const config: InterviewConfig = {
      ...formData,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now()
    };
    setConfig(config);
    navigate('/session');
  };

  const handleCategoryChange = (cat: JobCategory) => {
    setFormData({
      ...formData,
      category: cat,
      role: JOB_ROLES_MAP[cat][0]
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-fadeIn text-slate-50 relative z-10 pt-4">
      <div className="text-center space-y-4 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500 rounded-full mix-blend-screen filter blur-[100px] opacity-20 pointer-events-none"></div>
        <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-200 to-purple-300 tracking-tight">Set Your Career Pilot</h1>
        <p className="text-lg text-slate-400 font-light max-w-2xl mx-auto">Customize your simulation parameters to match your target job profile and company environment.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-slate-900/60 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 p-8 md:p-12 space-y-10 relative overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-[120px] opacity-10 pointer-events-none"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10">
          {/* Column 1 */}
          <div className="space-y-8">
            <div className="space-y-2">
              <label className="flex items-center text-sm font-bold text-indigo-300 uppercase tracking-widest">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                Job Category
              </label>
              <select 
                value={formData.category}
                onChange={(e) => handleCategoryChange(e.target.value as JobCategory)}
                className="w-full bg-slate-950/50 border border-white/10 text-white rounded-xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all appearance-none shadow-inner"
              >
                {Object.values(JobCategory).map(cat => (
                  <option key={cat} value={cat} className="bg-slate-900 text-white">{cat}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="flex items-center text-sm font-bold text-indigo-300 uppercase tracking-widest">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                Target Role
              </label>
              <select 
                value={formData.role}
                onChange={(e) => setFormData({...formData, role: e.target.value})}
                className="w-full bg-slate-950/50 border border-white/10 text-white rounded-xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all appearance-none shadow-inner"
              >
                {JOB_ROLES_MAP[formData.category].map(role => (
                  <option key={role} value={role} className="bg-slate-900 text-white">{role}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="flex items-center text-sm font-bold text-indigo-300 uppercase tracking-widest">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
                Interview Focus
              </label>
              <select 
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value as InterviewType})}
                className="w-full bg-slate-950/50 border border-white/10 text-white rounded-xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all appearance-none shadow-inner"
              >
                {INTERVIEW_TYPES.map(type => (
                  <option key={type} value={type} className="bg-slate-900 text-white">{type}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Column 2 */}
          <div className="space-y-8">
            <div className="space-y-2">
              <label className="flex items-center text-sm font-bold text-indigo-300 uppercase tracking-widest">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                Experience Level
              </label>
              <select 
                value={formData.experience}
                onChange={(e) => setFormData({...formData, experience: e.target.value as ExperienceLevel})}
                className="w-full bg-slate-950/50 border border-white/10 text-white rounded-xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all appearance-none shadow-inner"
              >
                {EXPERIENCE_LEVELS.map(level => (
                  <option key={level} value={level} className="bg-slate-900 text-white">{level}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="flex items-center text-sm font-bold text-indigo-300 uppercase tracking-widest">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                Company Environment
              </label>
              <select 
                value={formData.companyType}
                onChange={(e) => setFormData({...formData, companyType: e.target.value as CompanyType})}
                className="w-full bg-slate-950/50 border border-white/10 text-white rounded-xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all appearance-none shadow-inner"
              >
                {COMPANY_TYPES.map(type => (
                  <option key={type} value={type} className="bg-slate-900 text-white">{type}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="flex items-center text-sm font-bold text-indigo-300 uppercase tracking-widest">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                Resume Context (Optional)
              </label>
              <textarea 
                placeholder="Paste key points from your resume to allow the AI to ask highly personalized questions..."
                value={formData.resumeText}
                onChange={(e) => setFormData({...formData, resumeText: e.target.value})}
                className="w-full bg-slate-950/50 border border-white/10 text-white rounded-xl px-5 py-4 h-32 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none text-sm placeholder:text-slate-600 shadow-inner"
              />
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div className="flex items-center text-sm text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-5 py-3 rounded-xl backdrop-blur-md">
            <svg className="w-5 h-5 text-indigo-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Simulation runs approximately 10-15 minutes
          </div>
          <button 
            type="submit"
            className="w-full md:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:from-blue-500 hover:to-indigo-500 transition-all shadow-[0_0_30px_rgba(79,70,229,0.3)] hover:shadow-[0_0_50px_rgba(79,70,229,0.5)] flex items-center justify-center transform hover:scale-105"
          >
            Launch Interview
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
};

export default InterviewSetup;
