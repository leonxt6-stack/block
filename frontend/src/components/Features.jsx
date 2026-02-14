import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Database, Brain, Zap } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Eye,
      title: 'Real-time DDoS Detection',
      description: 'Advanced ML algorithms monitor traffic 24/7, identifying anomalies instantly.',
      stats: '99.8% accuracy',
      color: 'cyan',
    },
    {
      icon: Database,
      title: 'Blockchain Threat Storage',
      description: 'Every attack is logged in an immutable ledger for forensic analysis and compliance.',
      stats: '100% tamper-proof',
      color: 'violet',
    },
    {
      icon: Brain,
      title: 'AI Attack Prediction',
      description: 'Predictive models anticipate threats before they materialize using historical patterns.',
      stats: '85% prevention rate',
      color: 'emerald',
    },
    {
      icon: Zap,
      title: 'Automated Response System',
      description: 'Instant mitigation protocols activate without human intervention, blocking threats in milliseconds.',
      stats: '<100ms response',
      color: 'orange',
    },
  ];

  return (
    <section className="relative py-24 px-4 md:px-8 bg-slate-950" data-testid="features-section">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-cyber-violet font-mono text-sm uppercase tracking-widest">Core Capabilities</span>
          <h2 className="font-unbounded text-4xl md:text-5xl font-semibold tracking-tight text-white mt-4 mb-6">
            Enterprise-Grade Features
          </h2>
          <p className="text-base md:text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Comprehensive protection powered by cutting-edge technology and intelligent automation.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            const colorMap = {
              cyan: { bg: 'bg-cyber-cyan/10', border: 'border-cyber-cyan/30', text: 'text-cyber-cyan', glow: 'shadow-[0_0_20px_rgba(6,182,212,0.2)]' },
              violet: { bg: 'bg-cyber-violet/10', border: 'border-cyber-violet/30', text: 'text-cyber-violet', glow: 'shadow-[0_0_20px_rgba(124,58,237,0.2)]' },
              emerald: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-500', glow: 'shadow-[0_0_20px_rgba(16,185,129,0.2)]' },
              orange: { bg: 'bg-orange-500/10', border: 'border-orange-500/30', text: 'text-orange-500', glow: 'shadow-[0_0_20px_rgba(245,158,11,0.2)]' },
            };
            const colors = colorMap[feature.color];

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.6 }}
                className={`relative overflow-hidden rounded-2xl border ${colors.border} bg-slate-950/50 p-8 backdrop-blur-md hover:${colors.glow} transition-all group`}
                data-testid={`feature-card-${idx + 1}`}
              >
                <div className={`absolute top-0 right-0 w-40 h-40 ${colors.bg} rounded-full blur-3xl opacity-50 group-hover:opacity-70 transition-opacity`} />
                
                <div className="relative">
                  <div className={`inline-flex items-center justify-center w-16 h-16 ${colors.bg} border ${colors.border} rounded-xl mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-8 h-8 ${colors.text}`} />
                  </div>
                  
                  <h3 className="font-unbounded text-2xl font-medium text-white mb-4">{feature.title}</h3>
                  <p className="text-slate-400 leading-relaxed mb-6">{feature.description}</p>
                  
                  <div className={`inline-flex items-center gap-2 px-4 py-2 ${colors.bg} border ${colors.border} rounded-lg`}>
                    <div className={`w-2 h-2 ${colors.text.replace('text-', 'bg-')} rounded-full animate-pulse`} />
                    <span className={`${colors.text} font-mono text-sm font-medium`}>{feature.stats}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="glass rounded-2xl p-8 md:p-12 inline-block">
            <p className="text-slate-300 text-lg md:text-xl mb-4">
              <span className="text-cyber-cyan font-unbounded font-bold">10,000+</span> threats blocked daily
            </p>
            <p className="text-slate-400 text-sm">
              Protecting enterprises across 45+ countries
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;