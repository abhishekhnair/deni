import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mic, 
  MicOff, 
  Video, 
  VideoOff, 
  Play, 
  Square, 
  RefreshCcw, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles,
  Timer,
  ChevronRight,
  TrendingUp,
  Brain,
  MessageSquare
} from 'lucide-react';
import { 
  ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar,
  BarChart, Bar, XAxis, YAxis, Tooltip
} from 'recharts';

const MockInterview = () => {
  const [stage, setStage] = useState('setup'); // setup, interview, result
  const [isRecording, setIsRecording] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes
  const [transcript, setTranscript] = useState('');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [loading, setLoading] = useState(false);
  const [evaluation, setEvaluation] = useState(null);
  const videoRef = useRef(null);

  const questions = [
    "Tell me about yourself and your background.",
    "Why are you interested in this role?",
    "What is your greatest technical strength?",
    "Describe a challenging problem you solved recently.",
    "Where do you see yourself in 5 years?"
  ];

  useEffect(() => {
    let interval;
    if (stage === 'interview' && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [stage, timeLeft]);

  const toggleCamera = async () => {
    if (!isCameraOn) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        videoRef.current.srcObject = stream;
        setIsCameraOn(true);
      } catch (err) {
        console.error("Camera error:", err);
      }
    } else {
      const stream = videoRef.current.srcObject;
      stream.getTracks().forEach(track => track.stop());
      setIsCameraOn(false);
    }
  };

  const startInterview = () => {
    setStage('interview');
    setTimeLeft(600);
  };

  const handleFinish = () => {
    setLoading(true);
    // Simulate AI evaluation
    setTimeout(() => {
      setEvaluation({
        overall: 78,
        communication: 85,
        technical: 72,
        confidence: "Medium-High",
        strengths: ["Clear articulation", "Structured answers", "Good eye contact"],
        weaknesses: ["Needs more technical depth", "Use of filler words", "Pacing could be better"],
        radarData: [
          { subject: 'Communication', A: 85, fullMark: 100 },
          { subject: 'Confidence', A: 80, fullMark: 100 },
          { subject: 'Technical', A: 72, fullMark: 100 },
          { subject: 'Structure', A: 75, fullMark: 100 },
          { subject: 'Clarity', A: 88, fullMark: 100 },
        ]
      });
      setStage('result');
      setLoading(false);
    }, 2000);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <header>
        <h1 className="text-4xl font-black tracking-tight">AI Mock <span className="text-primary-500">Interview</span></h1>
        <p className="text-slate-500 font-medium">Practice with our AI interviewer and get real-time performance analytics.</p>
      </header>

      {stage === 'setup' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="card space-y-8">
            <h2 className="text-2xl font-bold">Interview Setup</h2>
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-xl ${isCameraOn ? 'bg-emerald-500/10 text-emerald-500' : 'bg-slate-800 text-slate-500'}`}>
                    <Video size={20} />
                  </div>
                  <span className="font-bold">Camera Access</span>
                </div>
                <button 
                  onClick={toggleCamera}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${isCameraOn ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
                >
                  {isCameraOn ? 'Enabled' : 'Enable'}
                </button>
              </div>
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-primary-500/10 text-primary-500">
                    <Mic size={20} />
                  </div>
                  <span className="font-bold">Microphone Access</span>
                </div>
                <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest flex items-center gap-1">
                  <CheckCircle2 size={14} /> Ready
                </span>
              </div>
            </div>

            <div className="p-6 bg-primary-600/10 border border-primary-500/20 rounded-2xl space-y-3">
              <h3 className="font-bold text-primary-400 flex items-center gap-2 italic">
                <Sparkles size={16} /> AI Advice
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Ensure you are in a well-lit room and speak clearly. The AI will monitor your confidence, tone, and content quality.
              </p>
            </div>

            <button 
              onClick={startInterview}
              disabled={!isCameraOn}
              className="w-full btn-primary py-4 text-lg shadow-xl shadow-primary-600/20 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              Start Practice Session <Play size={20} />
            </button>
          </div>

          <div className="card relative overflow-hidden bg-slate-900 flex items-center justify-center min-h-[400px]">
            {isCameraOn ? (
              <video ref={videoRef} autoPlay muted className="w-full h-full object-cover rounded-2xl" />
            ) : (
              <div className="text-center space-y-4">
                <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto text-slate-600">
                  <VideoOff size={40} />
                </div>
                <p className="text-slate-500 font-medium">Camera Preview</p>
              </div>
            )}
          </div>
        </div>
      )}

      {stage === 'interview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="relative card bg-slate-900 p-0 overflow-hidden aspect-video">
              <video ref={videoRef} autoPlay muted className="w-full h-full object-cover" />
              <div className="absolute top-6 left-6 flex gap-4">
                <div className="glass px-4 py-2 rounded-full flex items-center gap-2 text-white font-bold text-sm">
                  <Timer size={16} className="text-primary-500" /> {formatTime(timeLeft)}
                </div>
                <div className="glass px-4 py-2 rounded-full flex items-center gap-2 text-white font-bold text-sm">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" /> Recording
                </div>
              </div>
            </div>

            <div className="card border-l-4 border-primary-500">
              <div className="flex justify-between items-start mb-4">
                <p className="text-[10px] font-bold text-primary-500 uppercase tracking-widest">Current Question ({currentQuestion + 1}/5)</p>
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-white/5 rounded-lg text-slate-500"><Mic size={18} /></button>
                  <button className="p-2 hover:bg-white/5 rounded-lg text-slate-500"><RefreshCcw size={18} /></button>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-white leading-tight">
                {questions[currentQuestion]}
              </h2>
            </div>

            <div className="flex justify-between">
              <button 
                onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                className="px-6 py-3 text-slate-500 font-bold hover:text-white"
              >
                Previous
              </button>
              {currentQuestion < questions.length - 1 ? (
                <button 
                  onClick={() => setCurrentQuestion(currentQuestion + 1)}
                  className="btn-primary px-10"
                >
                  Next Question
                </button>
              ) : (
                <button 
                  onClick={handleFinish}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-3 rounded-xl font-bold transition-all"
                >
                  Finish Interview
                </button>
              )}
            </div>
          </div>

          <div className="space-y-8">
            <div className="card">
              <h3 className="text-lg font-bold mb-6">AI Feedback Log</h3>
              <div className="space-y-4 h-[300px] overflow-y-auto pr-2">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <p className="text-xs text-slate-500 mb-1">Tone Analysis</p>
                  <p className="text-sm font-medium text-slate-300">"Confidence level is steady. Good pacing."</p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <p className="text-xs text-slate-500 mb-1">Keyword Match</p>
                  <p className="text-sm font-medium text-slate-300">"You used 'Scalability' and 'Optimization'. Excellent."</p>
                </div>
              </div>
            </div>
            <div className="card bg-primary-600/10 border-primary-500/20">
              <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                <Brain size={18} /> Interview Tips
              </h3>
              <ul className="space-y-3">
                {["Try to use the STAR method.", "Keep your eye contact with the camera.", "Breathe and take short pauses."].map((tip, i) => (
                  <li key={i} className="text-xs text-slate-400 flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1 shrink-0" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {stage === 'result' && evaluation && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="card flex flex-col items-center justify-center text-center p-10">
              <div className="w-24 h-24 bg-primary-500/10 text-primary-500 rounded-full flex items-center justify-center mb-6">
                <span className="text-4xl font-black">{evaluation.overall}</span>
              </div>
              <h3 className="text-xl font-black mb-2">Overall Score</h3>
              <div className="px-4 py-2 bg-emerald-500/10 text-emerald-500 rounded-full text-xs font-bold uppercase tracking-widest">
                Passed Simulation
              </div>
            </div>

            <div className="lg:col-span-2 card">
              <h3 className="text-lg font-bold mb-6">Performance Radar</h3>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={evaluation.radarData}>
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis dataKey="subject" tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
                    <Radar name="Score" dataKey="A" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.4} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card space-y-6 border-l-4 border-emerald-500">
              <h3 className="text-lg font-bold text-emerald-500 flex items-center gap-2">
                <CheckCircle2 size={20} /> Strengths
              </h3>
              <ul className="space-y-4">
                {evaluation.strengths.map((s, i) => (
                  <li key={i} className="flex gap-3">
                    <div className="w-6 h-6 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
                      <TrendingUp size={14} />
                    </div>
                    <span className="text-sm text-slate-400 font-medium">{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card space-y-6 border-l-4 border-amber-500">
              <h3 className="text-lg font-bold text-amber-500 flex items-center gap-2">
                <AlertCircle size={20} /> Areas to Improve
              </h3>
              <ul className="space-y-4">
                {evaluation.weaknesses.map((w, i) => (
                  <li key={i} className="flex gap-3">
                    <div className="w-6 h-6 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                      <MessageSquare size={14} />
                    </div>
                    <span className="text-sm text-slate-400 font-medium">{w}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex justify-center gap-6">
            <button 
              onClick={() => setStage('setup')}
              className="btn-primary px-10 py-4 flex items-center gap-2"
            >
              Try Again <RefreshCcw size={20} />
            </button>
            <button className="glass border border-white/10 px-10 py-4 text-white font-bold rounded-2xl flex items-center gap-2">
              Share Report <ChevronRight size={20} />
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default MockInterview;
