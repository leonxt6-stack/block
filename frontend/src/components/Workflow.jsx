import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const Workflow = () => {
  const steps = [
    {
      step: '01',
      title: 'Traffic Ingestion',
      description: 'Cloud traffic is captured and analyzed at network edge points in real-time.',
      time: '< 1ms',
    },
    {
      step: '02',
      title: 'Pattern Analysis',
      description: 'AI models compare traffic against known attack signatures and behavioral patterns.',
      time: '< 5ms',
    },
    {
      step: '03',
      title: 'Threat Classification',
      description: 'Suspicious activity is classified by severity, type, and potential impact.',
      time: '< 10ms',
    },
    {
      step: '04',
      title: 'Blockchain Logging',
      description: 'Detected threats are recorded in immutable blockchain ledger with full metadata.',
      time: '< 50ms',
    },
    {
      step: '05',
      title: 'Response Activation',
      description: 'Automated defense protocols are triggered: rate limiting, IP blocking, traffic rerouting.',
      time: '< 100ms',
    },
    {
      step: '06',
      title: 'Continuous Learning',
      description: 'ML models are updated with new threat data to improve future detection accuracy.',
      time: 'Ongoing',
    },
  ];

  return (
    <section className="relative py-24 px-4 md:px-8 bg-slate-950" data-testid="workflow-section">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-cyber-violet font-mono text-sm uppercase tracking-widest">Workflow</span>
          <h2 className="font-unbounded text-4xl md:text-5xl font-semibold tracking-tight text-white mt-4 mb-6">
            Attack Detection Flow
          </h2>
          <p className="text-base md:text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">
            From threat detection to neutralization in under 100 milliseconds.
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden md:block absolute left-12 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyber-cyan via-cyber-violet to-emerald-500" />
          
          <div className="space-y-12">
            {steps.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="relative flex items-start gap-8"
                data-testid={`workflow-step-${idx + 1}`}
              >
                <div className="hidden md:flex relative z-10">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-cyber-cyan to-cyber-violet flex items-center justify-center border-4 border-slate-950">
                    <span className="font-unbounded text-2xl font-bold text-white">{item.step}</span>
                  </div>
                </div>
                
                <div className="flex-1 glass glass-hover rounded-2xl p-8 group">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                    <h3 className="font-unbounded text-2xl font-medium text-white group-hover:text-cyber-cyan transition-colors">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-2 text-cyber-cyan font-mono text-sm px-4 py-2 bg-cyber-cyan/10 border border-cyber-cyan/30 rounded-lg w-fit">
                      <CheckCircle className="w-4 h-4" />
                      {item.time}
                    </div>
                  </div>
                  <p className="text-slate-400 leading-relaxed">{item.description}</p>
                </div>

                <div className="md:hidden absolute -left-4 top-4 w-8 h-8 rounded-lg bg-gradient-to-br from-cyber-cyan to-cyber-violet flex items-center justify-center">
                  <span className="font-unbounded text-sm font-bold text-white">{item.step}</span>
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
          className="mt-20 glass rounded-2xl p-8 md:p-12 text-center"
        >
          <h3 className="font-unbounded text-2xl md:text-3xl font-semibold text-white mb-4">
            Total Response Time: <span className="text-cyber-cyan">&lt; 100ms</span>
          </h3>
          <p className="text-slate-400 text-lg">
            From detection to mitigation, our system operates 100x faster than traditional solutions.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Workflow;