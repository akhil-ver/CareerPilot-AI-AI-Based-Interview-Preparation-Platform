import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { InterviewConfig, ChatTurn, InterviewSessionData } from '../types';
import { startInterview, getNextQuestion, evaluateInterview } from '../services/geminiService';

interface Props {
  config: InterviewConfig;
}

const InterviewSession: React.FC<Props> = ({ config }) => {
  const navigate = useNavigate();
  const [chatHistory, setChatHistory] = useState<ChatTurn[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [isFinishing, setIsFinishing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const init = async () => {
      try {
        const firstQuestion = await startInterview(config);
        setChatHistory([{
          role: 'interviewer',
          content: firstQuestion || "Hello! Let's get started. Could you please introduce yourself and tell me about your background relevant to this role?",
          timestamp: Date.now()
        }]);
      } catch (e: any) {
        console.error(e);
        setChatHistory([{
          role: 'interviewer',
          content: "⚠️ **System Error:** Could not connect to the AI model. Please ensure you have added a valid `VITE_API_KEY` to your `.env` file and try again.",
          timestamp: Date.now()
        }]);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, [config]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatHistory]);

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || loading) return;

    const userTurn: ChatTurn = {
      role: 'candidate',
      content: input,
      timestamp: Date.now()
    };

    const newHistory = [...chatHistory, userTurn];
    setChatHistory(newHistory);
    setInput('');
    setLoading(true);

    try {
      const nextQ = await getNextQuestion(config, newHistory);
      setChatHistory([...newHistory, {
        role: 'interviewer',
        content: nextQ || "That's interesting. Can you elaborate on that?",
        timestamp: Date.now()
      }]);
    } catch (e: any) {
      console.error(e);
      setChatHistory([...newHistory, {
        role: 'interviewer',
        content: "⚠️ **System Error:** Failed to generate a response. Please check your API key configuration.",
        timestamp: Date.now()
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleFinish = async () => {
    setIsFinishing(true);
    setLoading(true);
    try {
      const evaluation = await evaluateInterview(config, chatHistory);
      const sessionData: InterviewSessionData = {
        config,
        chatHistory,
        evaluation,
        status: 'completed'
      };

      // Save to local storage
      const existing = JSON.parse(localStorage.getItem('career_pilot_sessions') || '[]');
      localStorage.setItem('career_pilot_sessions', JSON.stringify([...existing, sessionData]));
      
      navigate(`/results/${config.id}`);
    } catch (e) {
      console.error(e);
      setIsFinishing(false);
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto h-[calc(100vh-120px)] flex flex-col animate-fadeIn relative z-10 pt-4">
      {/* Background Ambient */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full mix-blend-screen filter blur-[100px]"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full mix-blend-screen filter blur-[100px]"></div>
      </div>

      {/* Header */}
      <div className="bg-slate-900/80 backdrop-blur-xl border-b border-white/10 p-5 flex items-center justify-between rounded-t-[2rem] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="absolute inset-0 bg-indigo-500 rounded-xl blur animate-pulse opacity-50"></div>
            <div className="w-12 h-12 bg-slate-800 border border-white/10 text-indigo-400 rounded-xl flex items-center justify-center relative z-10">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
            </div>
          </div>
          <div>
            <h2 className="font-bold text-white leading-tight text-lg">{config.role} Session</h2>
            <p className="text-xs text-indigo-300 uppercase tracking-widest font-semibold">{config.type}</p>
          </div>
        </div>
        <div className="flex items-center space-x-5">
          <div className="hidden md:flex flex-col items-end">
            <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest flex items-center">
              <span className="w-2 h-2 rounded-full bg-emerald-400 mr-2 animate-pulse"></span>
              Live Simulation
            </span>
            <span className="text-xs text-slate-400 font-medium">AI Interviewer Active</span>
          </div>
          <button 
            onClick={handleFinish}
            disabled={isFinishing || chatHistory.length < 4}
            className="bg-red-500/10 border border-red-500/20 text-red-400 px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-red-500 hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed group flex items-center"
          >
            <span className="group-hover:hidden">End</span>
            <span className="hidden group-hover:inline">End & Evaluate</span>
          </button>
        </div>
      </div>

      {/* Chat Area */}
      <div 
        ref={scrollRef}
        className="flex-grow bg-slate-950/40 backdrop-blur-md overflow-y-auto p-6 md:p-8 space-y-8 scroll-smooth border-l border-r border-white/5"
      >
        {chatHistory.map((turn, i) => (
          <div 
            key={i} 
            className={`flex ${turn.role === 'interviewer' ? 'justify-start' : 'justify-end'} animate-slideInUp`}
          >
            <div className={`max-w-[85%] md:max-w-[70%] rounded-3xl p-5 relative group ${
              turn.role === 'interviewer' 
                ? 'bg-slate-800 text-slate-200 rounded-tl-sm border border-white/10 shadow-lg' 
                : 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-tr-sm shadow-[0_10px_30px_rgba(79,70,229,0.3)]'
            }`}>
              <div className={`text-[10px] font-black mb-2 uppercase tracking-widest ${turn.role === 'interviewer' ? 'text-indigo-400' : 'text-blue-200'}`}>
                {turn.role === 'interviewer' ? 'AI Interviewer' : 'You'}
              </div>
              <p className="whitespace-pre-wrap leading-relaxed font-medium text-[15px]">{turn.content}</p>
              <div className={`text-[10px] mt-3 text-right opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-2 right-4 ${turn.role === 'interviewer' ? 'text-slate-500' : 'text-blue-200'}`}>
                {new Date(turn.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        {loading && !isFinishing && (
          <div className="flex justify-start animate-fadeIn">
            <div className="bg-slate-800 rounded-3xl p-6 rounded-tl-sm border border-white/10 shadow-lg flex items-center space-x-3 w-24">
              <div className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        )}
        {isFinishing && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xl z-[100] flex items-center justify-center p-6 text-center animate-fadeIn">
            <div className="bg-slate-900 border border-white/10 rounded-[3rem] p-10 max-w-lg w-full shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 animate-pulse"></div>
              
              <div className="relative w-24 h-24 mx-auto mb-8">
                <div className="absolute inset-0 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
                <div className="absolute inset-2 border-4 border-purple-500/20 border-b-purple-500 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse' }}></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-8 h-8 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
              </div>
              
              <h2 className="text-3xl font-black text-white mb-3 tracking-tight">Analyzing Performance</h2>
              <p className="text-slate-400 mb-8 font-medium">Our AI is meticulously evaluating your responses across 15 dimensions to generate your Readiness Profile...</p>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <form 
        onSubmit={handleSubmit}
        className="bg-slate-900/90 backdrop-blur-2xl p-5 border-t border-white/10 rounded-b-[2rem] shadow-[0_-10px_40px_rgba(0,0,0,0.2)]"
      >
        <div className="relative flex items-end space-x-4">
          <div className="flex-grow relative">
            <textarea 
              rows={2}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit();
                }
              }}
              placeholder="Type your response to the AI interviewer..."
              className="w-full bg-slate-950/50 border border-white/10 text-white rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none shadow-inner text-sm placeholder:text-slate-500 font-medium"
            />
            <div className="absolute bottom-3 right-4">
              <span className="text-[10px] text-slate-600 font-bold uppercase tracking-widest hidden md:inline">
                Enter to send
              </span>
            </div>
          </div>
          <button 
            type="submit"
            disabled={!input.trim() || loading}
            className="flex-shrink-0 bg-gradient-to-br from-blue-600 to-indigo-600 text-white h-14 w-14 rounded-2xl hover:from-blue-500 hover:to-indigo-500 transition-all shadow-[0_0_20px_rgba(79,70,229,0.3)] disabled:opacity-30 disabled:shadow-none flex items-center justify-center transform hover:scale-105 disabled:hover:scale-100"
          >
            <svg className="w-6 h-6 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
};

export default InterviewSession;
