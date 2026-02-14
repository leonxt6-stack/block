import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Shield, CheckCircle, ArrowRight } from 'lucide-react';

const About = () => {
  const fadeUpVariant = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <section id="about" className="relative py-24 px-4 md:px-8 bg-slate-950" data-testid="about-section">
      <div className="max-w-7xl mx-auto">
        <motion.div {...fadeUpVariant} className="text-center mb-16">
          <span className="text-cyber-violet font-mono text-sm uppercase tracking-widest">The Challenge</span>
          <h2 className="font-unbounded text-4xl md:text-5xl font-semibold tracking-tight text-white mt-4 mb-6">
            DDoS Attacks: A Growing Threat
          </h2>
          <p className="text-base md:text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Distributed Denial of Service attacks cripple cloud infrastructure, causing millions in losses and compromising data security.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <motion.div
            {...fadeUpVariant}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="glass glass-hover rounded-2xl p-8 text-center group"
            data-testid="problem-card-1"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center justify-center group-hover:border-red-500/60 transition-colors">
              <AlertTriangle className="w-8 h-8 text-red-500" />
            </div>
            <h3 className="font-unbounded text-xl font-medium text-white mb-3">$120B+ Annual Loss</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Global businesses lose billions annually due to DDoS attacks on cloud infrastructure.
            </p>
          </motion.div>

          <motion.div
            {...fadeUpVariant}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="glass glass-hover rounded-2xl p-8 text-center group"
            data-testid="problem-card-2"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-lg bg-orange-500/10 border border-orange-500/30 flex items-center justify-center group-hover:border-orange-500/60 transition-colors">
              <AlertTriangle className="w-8 h-8 text-orange-500" />
            </div>
            <h3 className="font-unbounded text-xl font-medium text-white mb-3">10M+ Attacks/Year</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Attacks are increasing in frequency and sophistication, overwhelming traditional defenses.
            </p>
          </motion.div>

          <motion.div
            {...fadeUpVariant}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="glass glass-hover rounded-2xl p-8 text-center group"
            data-testid="problem-card-3"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-lg bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center group-hover:border-yellow-500/60 transition-colors">
              <AlertTriangle className="w-8 h-8 text-yellow-500" />
            </div>
            <h3 className="font-unbounded text-xl font-medium text-white mb-3">Slow Detection</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Legacy systems take minutes to detect threats, allowing massive damage before response.
            </p>
          </motion.div>
        </div>

        <motion.div {...fadeUpVariant} className="text-center mb-16">
          <span className="text-cyber-cyan font-mono text-sm uppercase tracking-widest">Our Solution</span>
          <h2 className="font-unbounded text-4xl md:text-5xl font-semibold tracking-tight text-white mt-4 mb-6">
            AI + Blockchain Defense System
          </h2>
          <p className="text-base md:text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Real-time threat detection powered by artificial intelligence with immutable blockchain logging for unprecedented security.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          <motion.div
            {...fadeUpVariant}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="relative overflow-hidden rounded-2xl border border-cyber-cyan/30 bg-gradient-to-b from-slate-900 to-slate-950 p-8 group hover:border-cyber-cyan/60 transition-all"
            data-testid="solution-card-1"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyber-cyan/5 rounded-full blur-3xl group-hover:bg-cyber-cyan/10 transition-all" />
            <div className="relative">
              <div className="w-14 h-14 mb-6 rounded-xl bg-cyber-cyan/10 border border-cyber-cyan/30 flex items-center justify-center">
                <Shield className="w-7 h-7 text-cyber-cyan" />
              </div>
              <h3 className="font-unbounded text-2xl font-medium text-white mb-4">Real-Time AI Detection</h3>
              <p className="text-slate-400 leading-relaxed mb-6">
                Machine learning algorithms analyze traffic patterns in milliseconds, identifying threats before they escalate.
              </p>
              <div className="flex items-center text-cyber-cyan text-sm font-mono">
                <CheckCircle className="w-4 h-4 mr-2" />
                99.8% Detection Rate
              </div>
            </div>
          </motion.div>

          <motion.div
            {...fadeUpVariant}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="relative overflow-hidden rounded-2xl border border-cyber-violet/30 bg-gradient-to-b from-slate-900 to-slate-950 p-8 group hover:border-cyber-violet/60 transition-all"
            data-testid="solution-card-2"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyber-violet/5 rounded-full blur-3xl group-hover:bg-cyber-violet/10 transition-all" />
            <div className="relative">
              <div className="w-14 h-14 mb-6 rounded-xl bg-cyber-violet/10 border border-cyber-violet/30 flex items-center justify-center">
                <Shield className="w-7 h-7 text-cyber-violet" />
              </div>
              <h3 className="font-unbounded text-2xl font-medium text-white mb-4">Blockchain Ledger</h3>
              <p className="text-slate-400 leading-relaxed mb-6">
                Every threat is recorded in an immutable blockchain, creating transparent audit trails and threat intelligence.
              </p>
              <div className="flex items-center text-cyber-violet text-sm font-mono">
                <CheckCircle className="w-4 h-4 mr-2" />
                100% Tamper-Proof
              </div>
            </div>
          </motion.div>

          <motion.div
            {...fadeUpVariant}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="relative overflow-hidden rounded-2xl border border-emerald-500/30 bg-gradient-to-b from-slate-900 to-slate-950 p-8 group hover:border-emerald-500/60 transition-all"
            data-testid="solution-card-3"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl group-hover:bg-emerald-500/10 transition-all" />
            <div className="relative">
              <div className="w-14 h-14 mb-6 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                <Shield className="w-7 h-7 text-emerald-500" />
              </div>
              <h3 className="font-unbounded text-2xl font-medium text-white mb-4">Automated Response</h3>
              <p className="text-slate-400 leading-relaxed mb-6">
                Instant mitigation protocols activate automatically, neutralizing threats without human intervention.
              </p>
              <div className="flex items-center text-emerald-500 text-sm font-mono">
                <CheckCircle className="w-4 h-4 mr-2" />
                &lt;100ms Response Time
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;