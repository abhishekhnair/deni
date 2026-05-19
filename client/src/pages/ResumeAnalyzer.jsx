import React, { useState } from 'react';
import { 
  Upload, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Search, 
  Star, 
  Zap, 
  ShieldCheck, 
  Layers,
  ArrowRight,
  RefreshCcw,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ResumeAnalyzer = () => {
  const [file, setFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleUpload = () => {
    setIsAnalyzing(true);
    // Simulate API call
    setTimeout(() => {
      setResult({
        score: 84,
        keywordScore: 72,
        summary: "Highly skilled Frontend Developer with a strong focus on React and modern UI/UX principles. Demonstrated expertise in building scalable web applications and optimizing client-side performance.",
        extractedSkills: ["React.js", "Tailwind CSS", "TypeScript", "Node.js", "Redux", "Git"],
        missingSkills: ["Docker", "Unit Testing (Jest)", "CI/CD Pipelines", "Next.js"],
        suggestions: [
          "Quantify your achievements: Use metrics like 'Improved page load speed by 30%'.",
          "Strengthen your professional summary with more industry-specific keywords.",
          "Add a dedicated section for 'Certifications' to boost ATS visibility.",
          "Optimize formatting for better readability by standard ATS software."
        ],
        readability: "Good",
        atsMatch: "High"
      });
      setIsAnalyzing(false);
    }, 2500);
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight">Resume <span className="text-primary-500">Analyzer</span></h1>
          <p className="text-slate-500 font-medium">Optimize your resume for elite Applicant Tracking Systems.</p>
        </div>
        <div className="flex gap-2">
          <div className="px-4 py-2 glass border border-white/10 rounded-xl text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <ShieldCheck size={14} className="text-emerald-500" /> Privacy Protected
          </div>
        </div>
      </header>

      {!result ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`relative card border-2 border-dashed flex flex-col items-center justify-center py-24 space-y-6 transition-all cursor-pointer overflow-hidden ${
            dragActive ? 'border-primary-500 bg-primary-500/5' : 'border-slate-800 hover:border-primary-500/50'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => document.getElementById('fileInput').click()}
        >
          <div className="absolute inset-0 bg-primary-600/5 -z-10" />
          <div className="w-20 h-20 bg-primary-500/10 text-primary-500 rounded-3xl flex items-center justify-center shadow-lg shadow-primary-500/10">
            <Upload size={32} />
          </div>
          <div className="text-center space-y-2">
            <p className="text-xl font-bold text-slate-900 dark:text-white transition-colors">Drag and drop your resume</p>
            <p className="text-sm text-slate-500">Supports PDF, DOCX or TXT (Max 10MB)</p>
          </div>

          <input 
            id="fileInput" 
            type="file" 
            className="hidden" 
            onChange={(e) => setFile(e.target.files[0])} 
          />
          {file && (
            <motion.div 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-2xl text-primary-400 font-bold"
            >
              <FileText size={20} />
              {file.name}
            </motion.div>
          )}
          {file && (
            <button 
              onClick={(e) => { e.stopPropagation(); handleUpload(); }}
              disabled={isAnalyzing}
              className="btn-primary mt-6 px-10 py-4 flex items-center gap-3 shadow-xl shadow-primary-600/20"
            >
              {isAnalyzing ? (
                <>
                  <RefreshCcw size={20} className="animate-spin" /> Analyzing Resume...
                </>
              ) : (
                <>
                  Analyze Now <ArrowRight size={20} />
                </>
              )}
            </button>
          )}
        </motion.div>
      ) : (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Left Column: Scores & Summary */}
          <div className="space-y-8">
            <div className="card flex flex-col items-center justify-center text-center p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600/10 blur-3xl rounded-full -mr-16 -mt-16" />
              <h3 className="text-lg font-black mb-8 text-slate-900 dark:text-white transition-colors">ATS Compatibility</h3>

              <div className="relative w-40 h-40 flex items-center justify-center mb-6">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="80" cy="80" r="74" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-800" />
                  <motion.circle 
                    cx="80" cy="80" r="74" stroke="currentColor" strokeWidth="12" fill="transparent"
                    strokeDasharray={464.7}
                    initial={{ strokeDashoffset: 464.7 }}
                    animate={{ strokeDashoffset: 464.7 * (1 - result.score / 100) }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="text-primary-500"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-4xl font-black">{result.score}</span>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Score</span>
                </div>
              </div>
              <div className="flex gap-4 w-full">
                <div className="flex-1 p-3 bg-slate-100 dark:bg-white/5 rounded-xl transition-colors">
                  <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Keywords</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white transition-colors">{result.keywordScore}%</p>
                </div>

                <div className="flex-1 p-3 bg-slate-100 dark:bg-white/5 rounded-xl transition-colors">
                  <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">ATS Match</p>
                  <p className="text-sm font-bold text-emerald-500">{result.atsMatch}</p>
                </div>

              </div>
            </div>

            <div className="card bg-gradient-to-br from-primary-600/20 to-purple-600/20 border-primary-500/20">
              <h3 className="text-sm font-black mb-4 flex items-center gap-2 text-slate-900 dark:text-white transition-colors">
                <Sparkles size={16} className="text-primary-400" /> AI Professional Summary
              </h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic transition-colors">
                "{result.summary}"
              </p>

            </div>
          </div>

          {/* Right Column: Detailed Insights */}
          <div className="lg:col-span-2 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="card space-y-6">
                <h3 className="text-lg font-black flex items-center gap-2 text-emerald-500">
                  <Layers size={20} /> Extracted Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {result.extractedSkills.map((skill, i) => (
                    <span key={i} className="px-3 py-1.5 bg-emerald-500/10 text-emerald-500 rounded-lg text-xs font-bold border border-emerald-500/20">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="card space-y-6">
                <h3 className="text-lg font-black flex items-center gap-2 text-amber-500">
                  <AlertCircle size={20} /> Missing Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {result.missingSkills.map((skill, i) => (
                    <span key={i} className="px-3 py-1.5 bg-amber-500/10 text-amber-500 rounded-lg text-xs font-bold border border-amber-500/20">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="card space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600/5 blur-[100px] rounded-full -mr-32 -mt-32" />
              <h3 className="text-lg font-black flex items-center gap-2 text-slate-900 dark:text-white transition-colors">
                <Zap size={20} className="text-primary-500" /> Optimization Suggestions
              </h3>

              <div className="space-y-4">
                {result.suggestions.map((s, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5 group hover:bg-white/10 transition-all">
                    <div className="w-8 h-8 rounded-full bg-primary-600/10 flex items-center justify-center text-primary-500 shrink-0 group-hover:scale-110 transition-transform">
                      {i + 1}
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 font-medium leading-relaxed transition-colors">{s}</p>
                  </div>

                ))}
              </div>
            </div>

            <div className="flex justify-center">
              <button 
                onClick={() => setResult(null)}
                className="text-slate-500 hover:text-slate-900 dark:hover:text-white font-bold flex items-center gap-2 transition-colors"
              >

                <RefreshCcw size={18} /> Analyze Another Resume
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ResumeAnalyzer;
