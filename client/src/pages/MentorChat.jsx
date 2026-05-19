import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, 
  User, 
  MessageSquare, 
  Circle,
  Video,
  Phone,
  MoreVertical,
  Paperclip,
  Smile
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSocket } from '../context/SocketContext';

const MentorChat = () => {
  const socket = useSocket();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, role: 'mentor', content: "Hello! I'm your career mentor for today. How can I help you?", time: '10:00 AM' }
  ]);
  const [isOnline, setIsOnline] = useState(true);
  const messagesEndRef = useRef(null);
  const roomId = "general-mentor-room"; // In real app, this would be user-mentor specific

  useEffect(() => {
    if (!socket) return;

    socket.emit('join_chat', { roomId });

    socket.on('receive_message', (data) => {
      setMessages(prev => [...prev, { ...data, role: 'mentor', id: Date.now() }]);
    });

    return () => {
      socket.off('receive_message');
    };
  }, [socket]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!message.trim() || !socket) return;

    const msgData = {
      roomId,
      content: message,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      sender: 'student'
    };

    socket.emit('send_message', msgData);
    setMessages(prev => [...prev, { ...msgData, role: 'student', id: Date.now() }]);
    setMessage('');

    // Mock Mentor Reply for Demo
    setTimeout(() => {
      const replies = [
        "That's a great question! Have you considered specializing in Cloud Architecture?",
        "I've looked at your profile. Your skills in React are impressive.",
        "To ace the next interview, focus on System Design patterns.",
        "Don't worry about the current market trends, focus on building solid fundamentals."
      ];
      const randomReply = replies[Math.floor(Math.random() * replies.length)];
      const replyData = {
        roomId,
        content: randomReply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        role: 'mentor',
        id: Date.now() + 1
      };
      setMessages(prev => [...prev, replyData]);
    }, 2000);
  };


  return (
    <div className="h-[calc(100vh-120px)] flex flex-col gap-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight">Live <span className="text-primary-500">Mentorship</span></h1>
          <p className="text-slate-500 font-medium">Real-time collaboration with industry experts.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="px-4 py-2 glass border border-white/10 rounded-xl flex items-center gap-2">
            <Circle size={8} fill={isOnline ? "#10b981" : "#64748b"} className={isOnline ? "text-emerald-500 animate-pulse" : "text-slate-500"} />
            <span className="text-xs font-bold text-slate-900 dark:text-white transition-colors">{isOnline ? 'Mentor Online' : 'Mentor Offline'}</span>
          </div>
        </div>

      </header>

      <div className="flex-1 glass rounded-[40px] border border-white/10 flex flex-col overflow-hidden shadow-2xl">
        {/* Chat Header */}
        <div className="px-8 py-4 border-b border-white/10 flex items-center justify-between bg-white/5 backdrop-blur-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-white shadow-lg">
              <User size={24} />
            </div>
            <div>
              <h3 className="text-lg font-black italic text-slate-900 dark:text-white transition-colors">Dr. Robert Fox</h3>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Senior Career Strategist</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-white/5 rounded-xl text-slate-400 transition-colors"><Video size={18} /></button>
            <button className="p-2 hover:bg-white/5 rounded-xl text-slate-400 transition-colors"><Phone size={18} /></button>
            <button className="p-2 hover:bg-white/5 rounded-xl text-slate-400 transition-colors"><MoreVertical size={18} /></button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-hide">
          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.role === 'student' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[70%] space-y-1 ${msg.role === 'student' ? 'items-end' : 'items-start'}`}>
                  <div className={`p-4 rounded-[24px] text-sm font-medium shadow-xl ${
                    msg.role === 'student' 
                      ? 'bg-primary-600 text-white rounded-tr-none' 
                      : 'bg-white/5 text-slate-300 border border-white/10 rounded-tl-none'
                  }`}>
                    {msg.content}
                  </div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter px-2">{msg.time}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-6 bg-white/5 border-t border-white/10">
          <div className="max-w-4xl mx-auto relative group">
            <div className="absolute inset-0 bg-primary-600/20 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity rounded-3xl" />
            <div className="relative glass border border-white/10 rounded-3xl flex items-center p-2 gap-2 pr-4 shadow-2xl">
              <button className="p-3 text-slate-500 hover:text-white transition-colors"><Paperclip size={20} /></button>
              <input 
                type="text" 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your message to mentor..." 
                className="flex-1 bg-transparent border-none outline-none text-slate-900 dark:text-white text-sm py-3 px-2 placeholder:text-slate-500 dark:placeholder:text-slate-600 transition-colors"
              />
              <div className="flex items-center gap-2">

                <button className="p-3 text-slate-500 hover:text-white transition-colors"><Smile size={20} /></button>
                <button 
                  onClick={handleSend}
                  disabled={!message.trim()}
                  className="w-12 h-12 bg-primary-600 hover:bg-primary-700 disabled:opacity-50 disabled:hover:bg-primary-600 text-white rounded-2xl flex items-center justify-center transition-all shadow-lg shadow-primary-600/20"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentorChat;
