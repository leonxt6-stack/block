import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Box, Cloud, Shield } from 'lucide-react';

const TechStack = () => {
  const technologies = [
    {
      icon: Cpu,
      name: 'AI/ML',
      items: ['TensorFlow', 'PyTorch', 'Scikit-learn'],
      color: 'cyan',
    },
    {
      icon: Box,
      name: 'Blockchain',
      items: ['Ethereum', 'Hyperledger', 'Smart Contracts'],
      color: 'violet',
    },
    {
      icon: Cloud,
      name: 'Cloud Computing',
      items: ['AWS', 'Azure', 'Google Cloud'],
      color: 'emerald',
    },
    {
      icon: Shield,
      name: 'Cyber Security',
      items: ['Intrusion Detection', 'Traffic Analysis', 'Threat Intel'],
      color: 'orange',
    },
  ];

  return (
    <section className="relative py-24 px-4 md:px-8 bg-gradient-to-b from-slate-900 to-slate-950" data-testid="tech-stack-section">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-cyber-cyan font-mono text-sm uppercase tracking-widest">Technology Stack</span>
          <h2 className="font-unbounded text-4xl md:text-5xl font-semibold tracking-tight text-white mt-4 mb-6">
            Built on Cutting-Edge Tech
          </h2>
          <p className="text-base md:text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Leveraging the most advanced technologies to deliver unparalleled security and performance.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {technologies.map((tech, idx) => {
            const Icon = tech.icon;
            const colorMap = {
              cyan: { bg: 'bg-cyber-cyan/10', border: 'border-cyber-cyan/30', text: 'text-cyber-cyan' },
              violet: { bg: 'bg-cyber-violet/10', border: 'border-cyber-violet/30', text: 'text-cyber-violet' },
              emerald: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-500' },
              orange: { bg: 'bg-orange-500/10', border: 'border-orange-500/30', text: 'text-orange-500' },
            };
            const colors = colorMap[tech.color];

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.5 }}
                whileHover={{ y: -10 }}
                className="glass glass-hover rounded-2xl p-8 text-center group"
                data-testid={`tech-card-${idx + 1}`}
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`w-20 h-20 mx-auto mb-6 rounded-2xl ${colors.bg} border ${colors.border} flex items-center justify-center`}
                >
                  <Icon className={`w-10 h-10 ${colors.text}`} />
                </motion.div>
                
                <h3 className="font-unbounded text-xl font-medium text-white mb-4">{tech.name}</h3>
                
                <div className="space-y-2">
                  {tech.items.map((item, itemIdx) => (
                    <motion.div
                      key={itemIdx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.15 + itemIdx * 0.1 }}
                      className="text-slate-400 text-sm"
                    >
                      {item}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-20 grid md:grid-cols-3 gap-8"
        >
          <div className="text-center p-6">
            <div className="text-4xl md:text-5xl font-unbounded font-bold text-cyber-cyan mb-2">50+</div>
            <div className="text-slate-400 text-sm">Cloud Providers Supported</div>
          </div>
          <div className="text-center p-6">
            <div className="text-4xl md:text-5xl font-unbounded font-bold text-cyber-violet mb-2">1B+</div>
            <div className="text-slate-400 text-sm">Requests Processed Daily</div>
          </div>
          <div className="text-center p-6">
            <div className="text-4xl md:text-5xl font-unbounded font-bold text-emerald-500 mb-2">99.99%</div>
            <div className="text-slate-400 text-sm">System Uptime</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TechStack;