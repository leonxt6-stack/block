import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Twitter, Send, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', company: '', message: '' });
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section className="relative py-24 px-4 md:px-8 bg-slate-950" data-testid="contact-section">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-cyber-violet font-mono text-sm uppercase tracking-widest">Get In Touch</span>
          <h2 className="font-unbounded text-4xl md:text-5xl font-semibold tracking-tight text-white mt-4 mb-6">
            Partner With Us
          </h2>
          <p className="text-base md:text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Ready to secure your cloud infrastructure? Let's discuss how our solution can protect your business.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="glass rounded-2xl p-8 md:p-12">
              <h3 className="font-unbounded text-2xl font-semibold text-white mb-6">Project Information</h3>
              
              <div className="space-y-6 mb-8">
                <div>
                  <h4 className="text-cyber-cyan font-semibold mb-2">Research Focus</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Advanced threat detection using AI/ML algorithms combined with blockchain's immutability for enterprise-grade cloud security.
                  </p>
                </div>
                <div>
                  <h4 className="text-cyber-cyan font-semibold mb-2">Target Market</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Cloud service providers, enterprise IT departments, financial institutions, and government agencies requiring robust DDoS protection.
                  </p>
                </div>
                <div>
                  <h4 className="text-cyber-cyan font-semibold mb-2">Investment Opportunity</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Seeking strategic partners and investors to scale our platform and expand global cloud infrastructure protection.
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-800 pt-6">
                <h4 className="text-white font-semibold mb-4">Connect With Us</h4>
                <div className="flex gap-4">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="github-link"
                    className="w-12 h-12 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center hover:border-cyber-cyan hover:bg-cyber-cyan/10 transition-all group"
                  >
                    <Github className="w-5 h-5 text-slate-400 group-hover:text-cyber-cyan" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="linkedin-link"
                    className="w-12 h-12 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center hover:border-cyber-cyan hover:bg-cyber-cyan/10 transition-all group"
                  >
                    <Linkedin className="w-5 h-5 text-slate-400 group-hover:text-cyber-cyan" />
                  </a>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="twitter-link"
                    className="w-12 h-12 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center hover:border-cyber-cyan hover:bg-cyber-cyan/10 transition-all group"
                  >
                    <Twitter className="w-5 h-5 text-slate-400 group-hover:text-cyber-cyan" />
                  </a>
                  <a
                    href="mailto:contact@example.com"
                    data-testid="email-link"
                    className="w-12 h-12 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center hover:border-cyber-cyan hover:bg-cyber-cyan/10 transition-all group"
                  >
                    <Mail className="w-5 h-5 text-slate-400 group-hover:text-cyber-cyan" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="glass rounded-2xl p-8 md:p-12">
              {!submitted ? (
                <form onSubmit={handleSubmit} data-testid="contact-form">
                  <div className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        data-testid="input-name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan transition-all placeholder:text-slate-600"
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        data-testid="input-email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan transition-all placeholder:text-slate-600"
                        placeholder="john@company.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-slate-300 mb-2">
                        Company / Organization
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        data-testid="input-company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan transition-all placeholder:text-slate-600"
                        placeholder="Acme Corp"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        data-testid="input-message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan transition-all placeholder:text-slate-600 resize-none"
                        placeholder="Tell us about your cloud security needs..."
                      />
                    </div>

                    <button
                      type="submit"
                      data-testid="submit-button"
                      className="w-full px-8 py-4 bg-cyber-cyan text-black font-bold uppercase tracking-widest rounded-lg hover:bg-cyber-cyan-light shadow-[0_0_20px_-5px_rgba(6,182,212,0.5)] transition-all active:scale-95 flex items-center justify-center gap-2"
                    >
                      <Send className="w-5 h-5" />
                      Send Message
                    </button>
                  </div>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12"
                  data-testid="success-message"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', delay: 0.2 }}
                    className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center mb-6"
                  >
                    <CheckCircle className="w-10 h-10 text-emerald-500" />
                  </motion.div>
                  <h3 className="font-unbounded text-2xl font-semibold text-white mb-3">Message Sent!</h3>
                  <p className="text-slate-400 text-center">
                    Thank you for your interest. We'll get back to you shortly.
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-20 text-center"
        >
          <div className="inline-flex items-center gap-4 text-slate-500 text-sm">
            <div className="h-px w-12 bg-slate-800" />
            <p className="font-mono">© 2026 Blockchain DDoS Protection System. Built for Emergent.</p>
            <div className="h-px w-12 bg-slate-800" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;