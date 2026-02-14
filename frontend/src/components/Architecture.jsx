import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';

const Architecture = () => {
  const stages = [
    { id: 1, title: 'Traffic Monitoring', desc: 'Real-time analysis', color: 'cyan' },
    { id: 2, title: 'AI Detection', desc: 'Pattern recognition', color: 'violet' },
    { id: 3, title: 'Blockchain Log', desc: 'Immutable record', color: 'emerald' },
    { id: 4, title: 'Auto Defense', desc: 'Instant mitigation', color: 'orange' },
  ];

  return (
    <section className="relative py-24 px-4 md:px-8 bg-gradient-to-b from-slate-950 to-slate-900" data-testid="architecture-section">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-cyber-cyan font-mono text-sm uppercase tracking-widest">System Architecture</span>
          <h2 className="font-unbounded text-4xl md:text-5xl font-semibold tracking-tight text-white mt-4 mb-6">
            How It Works
          </h2>
          <p className="text-base md:text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Our four-stage defense system operates in real-time to detect, log, and neutralize threats.
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden md:flex absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-cyber-cyan via-cyber-violet to-emerald-500" style={{ transform: 'translateY(-50%)' }} />
          
          <div className="grid md:grid-cols-4 gap-8 relative z-10">
            {stages.map((stage, idx) => (
              <motion.div
                key={stage.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2, duration: 0.6 }}
                className="relative"
                data-testid={`architecture-stage-${stage.id}`}
              >
                <div className="glass glass-hover rounded-2xl p-8 text-center group h-full flex flex-col">
                  <div className={`w-16 h-16 mx-auto mb-6 rounded-full bg-${stage.color === 'cyan' ? 'cyber-cyan' : stage.color === 'violet' ? 'cyber-violet' : stage.color === 'emerald' ? 'emerald-500' : 'orange-500'}/10 border-2 border-${stage.color === 'cyan' ? 'cyber-cyan' : stage.color === 'violet' ? 'cyber-violet' : stage.color === 'emerald' ? 'emerald-500' : 'orange-500'}/50 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <span className="font-unbounded text-2xl font-bold" style={{ color: stage.color === 'cyan' ? '#00f0ff' : stage.color === 'violet' ? '#7c3aed' : stage.color === 'emerald' ? '#10b981' : '#f59e0b' }}>
                      {stage.id}
                    </span>
                  </div>
                  <h3 className="font-unbounded text-xl font-medium text-white mb-3">{stage.title}</h3>
                  <p className="text-slate-400 text-sm mb-6 flex-grow">{stage.desc}</p>
                  
                  {idx < stages.length - 1 && (
                    <div className="hidden md:flex absolute top-1/2 -right-4 transform -translate-y-1/2 z-20">
                      <ArrowRight className="w-6 h-6 text-slate-600" />
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-20 glass rounded-2xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Zap className="w-8 h-8 text-cyber-cyan" />
                <h3 className="font-unbounded text-2xl md:text-3xl font-semibold text-white">Lightning Fast Processing</h3>
              </div>
              <p className="text-slate-400 leading-relaxed mb-6">
                Our distributed architecture processes millions of requests per second, analyzing traffic patterns in real-time with sub-millisecond latency.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-cyber-cyan rounded-full" />
                  <span className="text-slate-300 text-sm">Edge computing for minimal latency</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-cyber-violet rounded-full" />
                  <span className="text-slate-300 text-sm">Distributed consensus mechanism</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                  <span className="text-slate-300 text-sm">Automated threat response protocols</span>
                </div>
              </div>
            </div>
            <div className="relative h-64 md:h-80">
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute w-40 h-40 border-2 border-cyber-cyan/30 rounded-full"
                />
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  className="absolute w-56 h-56 border-2 border-cyber-violet/20 rounded-full"
                />
                <motion.div
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
                  className="absolute w-72 h-72 border-2 border-emerald-500/10 rounded-full"
                />
                <div className="relative z-10 text-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                    className="w-24 h-24 mx-auto mb-4 border-4 border-cyber-cyan/50 rounded-lg"
                  />
                  <p className="font-mono text-cyber-cyan text-sm">PROCESSING</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Architecture;