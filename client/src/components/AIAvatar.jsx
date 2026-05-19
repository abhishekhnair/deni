import React from 'react';
import { motion } from 'framer-motion';

const AIAvatar = ({ isThinking, isSpeaking }) => {
  return (
    <div className="relative w-48 h-48 flex items-center justify-center">
      {/* Holographic Base Glow */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute inset-0 bg-primary-500/20 blur-[60px] rounded-full"
      />

      {/* 3D-like Sphere Layers */}
      <div className="relative w-32 h-32">
        {/* Outer Ring */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 border-2 border-primary-500/30 rounded-full border-t-transparent border-b-transparent shadow-[0_0_20px_rgba(14,165,233,0.3)]"
        />

        {/* Inner Core */}
        <motion.div 
          animate={isThinking ? {
            scale: [1, 1.1, 1],
            rotateY: [0, 180, 360],
          } : isSpeaking ? {
            scale: [1, 1.2, 1],
          } : {
            scale: [0.95, 1.05, 0.95],
          }}
          transition={{ duration: isThinking ? 1 : 3, repeat: Infinity }}
          className="absolute inset-4 bg-gradient-to-br from-primary-400 to-purple-600 rounded-full shadow-[0_0_40px_rgba(14,165,233,0.5)] flex items-center justify-center overflow-hidden"
        >
          {/* Animated Internal Patterns */}
          <motion.div 
            animate={{ 
              x: [-10, 10, -10],
              y: [-10, 10, -10]
            }}
            transition={{ duration: 5, repeat: Infinity }}
            className="w-full h-full opacity-30"
            style={{ 
              backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
              backgroundSize: '10px 10px'
            }}
          />
          
          {/* AI "Eyes" / Focal Point */}
          <div className="absolute flex gap-4">
            <motion.div 
              animate={isThinking ? { height: [4, 8, 4] } : { height: 8 }}
              className="w-2 bg-white rounded-full shadow-[0_0_10px_white]" 
            />
            <motion.div 
              animate={isThinking ? { height: [4, 8, 4] } : { height: 8 }}
              className="w-2 bg-white rounded-full shadow-[0_0_10px_white]" 
            />
          </div>
        </motion.div>

        {/* Floating Particles */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [-20, 20, -20],
              x: [-20, 20, -20],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              delay: i * 0.5
            }}
            className="absolute w-1 h-1 bg-primary-400 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`
            }}
          />
        ))}
      </div>

      {/* Reflection / Floor Glow */}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-24 h-4 bg-primary-500/10 blur-xl rounded-[100%]" />
    </div>
  );
};

export default AIAvatar;
