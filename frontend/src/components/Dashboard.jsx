import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity, AlertTriangle, Shield, TrendingUp } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState({
    threats: 0,
    blocked: 0,
    active: 0,
    uptime: 99.99,
  });

  const [recentAttacks, setRecentAttacks] = useState([]);
  const [trafficData, setTrafficData] = useState([]);

  useEffect(() => {
    const generateRandomAttack = () => {
      const types = ['SQL Injection', 'DDoS Flood', 'Brute Force', 'XSS Attack', 'Port Scan'];
      const sources = ['192.168.1.', '10.0.0.', '172.16.0.', '203.0.113.'];
      const severities = ['High', 'Medium', 'Low'];
      
      return {
        id: Date.now() + Math.random(),
        type: types[Math.floor(Math.random() * types.length)],
        source: sources[Math.floor(Math.random() * sources.length)] + Math.floor(Math.random() * 255),
        severity: severities[Math.floor(Math.random() * severities.length)],
        time: new Date().toLocaleTimeString(),
        blocked: true,
      };
    };

    const updateStats = () => {
      setStats(prev => ({
        threats: prev.threats + Math.floor(Math.random() * 3),
        blocked: prev.blocked + Math.floor(Math.random() * 2),
        active: Math.floor(Math.random() * 5),
        uptime: 99.99,
      }));
    };

    const updateAttacks = () => {
      setRecentAttacks(prev => {
        const newAttack = generateRandomAttack();
        const updated = [newAttack, ...prev].slice(0, 5);
        return updated;
      });
    };

    const updateTraffic = () => {
      setTrafficData(prev => {
        const newPoint = {
          time: new Date().toLocaleTimeString(),
          value: Math.floor(Math.random() * 100) + 50,
        };
        return [...prev, newPoint].slice(-10);
      });
    };

    setStats({ threats: 1247, blocked: 1198, active: 3, uptime: 99.99 });
    setRecentAttacks(Array.from({ length: 5 }, generateRandomAttack));
    setTrafficData(Array.from({ length: 10 }, (_, i) => ({
      time: new Date(Date.now() - (9 - i) * 2000).toLocaleTimeString(),
      value: Math.floor(Math.random() * 100) + 50,
    })));

    const statsInterval = setInterval(updateStats, 3000);
    const attacksInterval = setInterval(updateAttacks, 5000);
    const trafficInterval = setInterval(updateTraffic, 2000);

    return () => {
      clearInterval(statsInterval);
      clearInterval(attacksInterval);
      clearInterval(trafficInterval);
    };
  }, []);

  return (
    <section className="relative py-24 px-4 md:px-8 bg-gradient-to-b from-slate-950 to-slate-900" data-testid="dashboard-section">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-cyber-cyan font-mono text-sm uppercase tracking-widest">Live Demo</span>
          <h2 className="font-unbounded text-4xl md:text-5xl font-semibold tracking-tight text-white mt-4 mb-6">
            Real-Time Security Dashboard
          </h2>
          <p className="text-base md:text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Monitor threats, analyze patterns, and respond instantly with our unified command center.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass glass-hover rounded-xl p-6"
            data-testid="stat-card-threats"
          >
            <div className="flex items-center justify-between mb-4">
              <Activity className="w-8 h-8 text-cyber-cyan" />
              <div className="px-2 py-1 bg-cyber-cyan/10 border border-cyber-cyan/30 rounded text-cyber-cyan text-xs font-mono">LIVE</div>
            </div>
            <div className="text-3xl font-unbounded font-bold text-white mb-1">{stats.threats.toLocaleString()}</div>
            <div className="text-slate-400 text-sm">Threats Detected</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass glass-hover rounded-xl p-6"
            data-testid="stat-card-blocked"
          >
            <div className="flex items-center justify-between mb-4">
              <Shield className="w-8 h-8 text-emerald-500" />
              <TrendingUp className="w-5 h-5 text-emerald-500" />
            </div>
            <div className="text-3xl font-unbounded font-bold text-white mb-1">{stats.blocked.toLocaleString()}</div>
            <div className="text-slate-400 text-sm">Attacks Blocked</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="glass glass-hover rounded-xl p-6"
            data-testid="stat-card-active"
          >
            <div className="flex items-center justify-between mb-4">
              <AlertTriangle className="w-8 h-8 text-orange-500" />
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-2 h-2 bg-orange-500 rounded-full"
              />
            </div>
            <div className="text-3xl font-unbounded font-bold text-white mb-1">{stats.active}</div>
            <div className="text-slate-400 text-sm">Active Threats</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="glass glass-hover rounded-xl p-6"
            data-testid="stat-card-uptime"
          >
            <div className="flex items-center justify-between mb-4">
              <Shield className="w-8 h-8 text-cyber-violet" />
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            </div>
            <div className="text-3xl font-unbounded font-bold text-white mb-1">{stats.uptime}%</div>
            <div className="text-slate-400 text-sm">System Uptime</div>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="glass rounded-xl p-6"
            data-testid="traffic-chart"
          >
            <h3 className="font-unbounded text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <Activity className="w-5 h-5 text-cyber-cyan" />
              Traffic Analysis
            </h3>
            <div className="h-64 flex items-end gap-2">
              {trafficData.map((point, idx) => (
                <motion.div
                  key={idx}
                  initial={{ height: 0 }}
                  animate={{ height: `${point.value}%` }}
                  transition={{ duration: 0.5 }}
                  className="flex-1 bg-gradient-to-t from-cyber-cyan to-cyber-violet rounded-t relative group"
                >
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800 px-2 py-1 rounded text-xs text-white whitespace-nowrap">
                    {point.value}%
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="flex justify-between mt-4 text-xs text-slate-500">
              <span>-20s</span>
              <span>-10s</span>
              <span>Now</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="glass rounded-xl p-6"
            data-testid="recent-attacks"
          >
            <h3 className="font-unbounded text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-500" />
              Recent Threats
            </h3>
            <div className="space-y-3">
              {recentAttacks.map((attack) => (
                <motion.div
                  key={attack.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center justify-between p-3 bg-slate-900/50 border border-slate-800 rounded-lg hover:border-cyber-cyan/30 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-white text-sm font-medium">{attack.type}</span>
                      <span className={`px-2 py-0.5 text-xs rounded ${
                        attack.severity === 'High' ? 'bg-red-500/20 text-red-400' :
                        attack.severity === 'Medium' ? 'bg-orange-500/20 text-orange-400' :
                        'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {attack.severity}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-slate-500">
                      <span className="font-mono">{attack.source}</span>
                      <span>{attack.time}</span>
                    </div>
                  </div>
                  {attack.blocked && (
                    <Shield className="w-5 h-5 text-emerald-500" />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-8 glass rounded-xl p-6 text-center"
        >
          <p className="text-slate-300 text-sm">
            <span className="text-cyber-cyan font-mono">SIMULATION MODE</span> - Data shown is generated for demonstration purposes
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Dashboard;