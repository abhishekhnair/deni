import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, 
  User, 
  Bot, 
  Sparkles, 
  Mic, 
  Paperclip, 
  Trash2, 
  Plus, 
  History,
  Search,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MoreVertical,
  Volume2,
  VolumeX
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import AIAvatar from '../components/AIAvatar';

const SuggestedPrompt = ({ text, onClick }) => (
  <button 
    onClick={() => onClick(text)}
    className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-400 hover:border-primary-500 hover:text-primary-500 transition-all text-left whitespace-nowrap"
  >
    {text}
  </button>
);

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { id: 1, role: 'assistant', content: "Hello! I'm your elite AI Career Mentor. I can help you build roadmaps, analyze skills, or prepare for interviews. What's on your mind?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showHistory, setShowHistory] = useState(true);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(false);
  const messagesEndRef = useRef(null);

  const speak = (text) => {
    if (!isVoiceEnabled) return;
    window.speechSynthesis.cancel(); // Stop any current speech
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.1;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
    // Speak latest AI message
    const lastMessage = messages[messages.length - 1];
    if (lastMessage?.role === 'assistant' && isVoiceEnabled) {
      speak(lastMessage.content);
    }
  }, [messages, isLoading, isVoiceEnabled]);

  const handleSend = async (content = input) => {
    if (!content.trim()) return;
    
    const userMessage = { id: Date.now(), role: 'user', content };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // In a real app, we'd call the backend:
      // const res = await axios.post('/api/career/chat', { message: content, history: messages });
      
      // Simulating AI response and sentiment
      setTimeout(() => {
        const moods = ['Excited', 'Curious', 'Determined', 'Thoughtful'];
        const randomMood = moods[Math.floor(Math.random() * moods.length)];
        
        setMessages(prev => prev.map(m => m.id === userMessage.id ? {...m, sentiment: { emotionalState: randomMood }} : m));

        const aiResponse = { 
          id: Date.now() + 1,
          role: 'assistant', 
          content: `Based on your interest in "${content}", I recommend focusing on building a strong foundation in core concepts. Would you like me to generate a 6-month roadmap for this path?` 
        };
        setMessages(prev => [...prev, aiResponse]);
        setIsLoading(false);
      }, 1500);
    } catch (err) {
      console.error(err);
      setIsLoading(false);
    }
  };

  const startVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert("Voice recognition not supported in this browser.");
      return;
    }
    const recognition = new window.webkitSpeechRecognition();
    recognition.onresult = (event) => {
      setInput(event.results[0][0].transcript);
    };
    recognition.start();
  };

  const prompts = [
    "Which career suits me?",
    "How to become a Data Scientist?",
    "Skills needed for Cybersecurity?",
    "Review my career goals",
    "Prepare for a React interview"
  ];

  return (
    <div className="h-[calc(100vh-100px)] flex gap-6 overflow-hidden">
      {/* Chat History Sidebar */}
      <AnimatePresence>
        {showHistory && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 300, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="hidden lg:flex flex-col glass rounded-3xl border border-white/10 overflow-hidden"
          >
            <div className="p-4 border-b border-white/10 flex items-center justify-between">
              <h3 className="font-bold flex items-center gap-2">
                <History size={18} className="text-primary-500" /> Chat History
              </h3>
              <button className="p-2 hover:bg-white/5 rounded-lg text-slate-400">
                <Plus size={18} />
              </button>
            </div>
            <div className="p-4">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input 
                  type="text" 
                  placeholder="Search chats..." 
                  className="w-full bg-slate-900/50 border border-white/5 rounded-xl py-2 pl-10 pr-4 text-sm text-white focus:ring-1 focus:ring-primary-500 outline-none"
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {[1, 2, 3].map(i => (
                <button key={i} className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all ${i === 1 ? 'bg-primary-600/10 text-primary-400 border border-primary-600/20' : 'text-slate-500 hover:bg-white/5'}`}>
                  <MessageSquare size={16} />
                  <span className="text-sm font-medium truncate">Career Advice Session {i}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Chat Interface */}
      <div className="flex-1 flex flex-col md:flex-row gap-6 relative">
        {/* Toggle Sidebar Button */}
        <button 
          onClick={() => setShowHistory(!showHistory)}
          className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-12 glass border border-white/10 rounded-full hidden lg:flex items-center justify-center text-slate-400 hover:text-white z-10 transition-all"
        >
          {showHistory ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
        </button>

        {/* AI Avatar Display Panel (3D Simulation) */}
        <div className="hidden xl:flex w-80 glass rounded-[40px] border border-white/10 flex-col items-center justify-center p-8 text-center space-y-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-primary-600/5 -z-10" />
          <AIAvatar isThinking={isLoading} isSpeaking={isVoiceEnabled && !isLoading && messages[messages.length-1]?.role === 'assistant'} />
          <div className="space-y-2">
            <h3 className="text-xl font-black italic">AETHER-1</h3>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em]">Neural Career Architect</p>
          </div>
          <div className="w-full pt-6 border-t border-white/5 space-y-4">
            <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              <span>Processor Load</span>
              <span className="text-primary-500">2.4%</span>
            </div>
            <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
              <motion.div 
                animate={{ width: isLoading ? '80%' : '15%' }}
                className="h-full bg-primary-500 shadow-[0_0_10px_rgba(14,165,233,0.5)]" 
              />
            </div>
          </div>
        </div>

        <div className="flex-1 glass rounded-[40px] border border-white/10 flex flex-col overflow-hidden shadow-2xl">
          {/* Header */}
          <div className="px-8 py-4 border-b border-white/10 flex items-center justify-between bg-white/5 backdrop-blur-xl">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-2xl bg-primary-600 flex items-center justify-center text-white shadow-lg shadow-primary-500/20">
                <Sparkles size={20} />
              </div>
              <div>
                <h2 className="font-bold">Career AI Mentor</h2>
                <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Online
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setIsVoiceEnabled(!isVoiceEnabled)}
                className={`p-2 rounded-xl transition-all flex items-center gap-2 text-xs font-bold ${
                  isVoiceEnabled ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/20' : 'bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                {isVoiceEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
                <span className="hidden sm:inline">{isVoiceEnabled ? 'Voice Mode On' : 'Voice Mode Off'}</span>
              </button>
              <button className="p-2 hover:bg-white/5 rounded-xl text-slate-400"><Maximize2 size={18} /></button>
              <button className="p-2 hover:bg-white/5 rounded-xl text-slate-400"><MoreVertical size={18} /></button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-8 space-y-8 scroll-smooth">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-lg ${
                    msg.role === 'user' ? 'bg-primary-600 text-white' : 'bg-slate-800 text-slate-300'
                  }`}>
                    {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
                  </div>
                  <div className={`p-5 rounded-3xl leading-relaxed text-sm ${
                    msg.role === 'user' 
                      ? 'bg-primary-600 text-white rounded-tr-none' 
                      : 'bg-slate-900/50 text-slate-300 rounded-tl-none border border-white/5'
                  }`}>
                    {msg.content}
                    {msg.role === 'user' && msg.sentiment && (
                      <div className="mt-2 pt-2 border-t border-white/10 flex items-center gap-2">
                        <span className="text-[10px] font-black uppercase tracking-widest opacity-60 text-white/70">Mood:</span>
                        <span className="text-[10px] font-bold bg-white/20 px-2 py-0.5 rounded-full">{msg.sentiment.emotionalState}</span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-slate-800 flex items-center justify-center text-slate-300">
                    <Bot size={20} />
                  </div>
                  <div className="bg-slate-900/50 p-5 rounded-3xl rounded-tl-none border border-white/5 flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-bounce" />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Footer / Input Area */}
          <div className="p-8 pt-0">
            {/* Suggested Prompts */}
            <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar">
              {prompts.map((p, i) => (
                <SuggestedPrompt key={i} text={p} onClick={handleSend} />
              ))}
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-primary-500/10 blur-xl rounded-3xl opacity-0 group-focus-within:opacity-100 transition-opacity" />
              <div className="relative glass border border-white/10 rounded-3xl flex items-center p-2 focus-within:border-primary-500/50 transition-all shadow-xl">
                <button className="p-3 text-slate-500 hover:text-primary-500 transition-colors">
                  <Paperclip size={20} />
                </button>
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Message Career AI Mentor..."
                  className="flex-1 bg-transparent border-none outline-none py-3 px-2 text-white placeholder:text-slate-600"
                />
                <div className="flex items-center gap-1 pr-2">
                  <button 
                    onClick={startVoiceInput}
                    className="p-3 text-slate-500 hover:text-primary-500 transition-colors"
                  >
                    <Mic size={20} />
                  </button>
                  <button 
                    onClick={() => handleSend()}
                    disabled={!input.trim()}
                    className="p-3 bg-primary-600 hover:bg-primary-700 disabled:opacity-50 disabled:bg-slate-800 text-white rounded-2xl transition-all"
                  >
                    <Send size={20} />
                  </button>
                </div>
              </div>
            </div>
            <p className="text-[10px] text-center text-slate-600 mt-4 uppercase tracking-[0.2em] font-bold">
              AI can make mistakes. Verify important information.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
