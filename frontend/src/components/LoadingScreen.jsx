import React from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950">
      <div className="flex flex-col items-center gap-6">
        <motion.div
          className="relative w-24 h-24"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        >
          <div className="absolute inset-0 border-4 border-cyber-cyan/20 rounded-lg" />
          <div className="absolute inset-2 border-4 border-cyber-violet/40 rounded-lg" />
          <div className="absolute inset-4 border-4 border-cyber-cyan rounded-lg" />
        </motion.div>
        <motion.p
          className="text-cyber-cyan font-rajdhani text-lg tracking-wider"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          INITIALIZING SECURITY PROTOCOL...
        </motion.p>
      </div>
    </div>
  );
};

export default LoadingScreen;