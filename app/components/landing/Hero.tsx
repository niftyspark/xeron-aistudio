'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  Sparkles, Brain, Zap, Calendar, Database, Shield, Cpu, 
  Layers, MessageSquare, Code, Globe, Bot, Eye, Clock,
  ArrowRight, Check, Star, ChevronRight
} from 'lucide-react';
import { Button } from '@/app/components/ui/button';

const features = [
  {
    icon: Brain,
    title: 'Persistent Memory',
    description: 'XERON remembers everything across conversations - facts, preferences, and context persist forever.',
    color: 'from-purple-500 to-violet-600',
  },
  {
    icon: Zap,
    title: '20+ Built-in Skills',
    description: 'Code generation, data analysis, web3 tools, content creation, and more. Extensible skill system.',
    color: 'from-amber-500 to-orange-600',
  },
  {
    icon: Calendar,
    title: 'Scheduled Tasks',
    description: 'Set up recurring AI tasks with visual cron builder. XERON works while you sleep.',
    color: 'from-emerald-500 to-teal-600',
  },
  {
    icon: Cpu,
    title: '1000+ AI Models',
    description: 'Access to every major AI model: GPT-4o, Claude, Llama, Gemini, Mistral, and 900+ more.',
    color: 'from-blue-500 to-cyan-600',
  },
  {
    icon: Database,
    title: 'Self-Learning',
    description: 'XERON learns from your corrections and patterns, continuously improving responses.',
    color: 'from-rose-500 to-pink-600',
  },
  {
    icon: Shield,
    title: 'Decentralized Auth',
    description: 'No passwords. Connect your wallet on Base chain or sign in with email. Your data, your keys.',
    color: 'from-indigo-500 to-blue-600',
  },
  {
    icon: Layers,
    title: 'App Integrations',
    description: 'Connect 100+ external apps: Notion, Slack, GitHub, Discord, Figma, and more.',
    color: 'from-cyan-500 to-blue-600',
  },
  {
    icon: Bot,
    title: 'Autonomous Agents',
    description: 'Create AI agents that execute complex multi-step tasks on your behalf automatically.',
    color: 'from-green-500 to-emerald-600',
  },
];

const stats = [
  { value: '1000+', label: 'AI Models' },
  { value: '20+', label: 'Built-in Skills' },
  { value: '100+', label: 'App Integrations' },
  { value: '$0', label: 'To Start' },
];

const howItWorks = [
  {
    step: '01',
    title: 'Connect or Sign In',
    description: 'Use your wallet, email, or continue as guest. No password needed.',
  },
  {
    step: '02',
    title: 'Start Chatting',
    description: 'Ask anything. XERON remembers context and learns from interactions.',
  },
  {
    step: '03',
    title: 'Enable Skills',
    description: 'Activate skills for coding, analysis, automation, and more.',
  },
];

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-background">
      {/* Background effects */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px]" />
      
      {/* Geometric Accents */}
      <div className="absolute top-[200px] right-[-100px] width-[400px] height-[400px] border border-white/5 rounded-full z-0 hidden lg:block" />
      <div className="absolute top-[250px] right-[-50px] width-[300px] height-[300px] border border-accent/10 rounded-full z-0 hidden lg:block" />

      <div className="relative z-10">
        {/* Navigation */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-black" />
            </div>
            <span className="text-xl font-black tracking-tighter text-accent">XERON_OS</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/dashboard">
              <Button variant="ghost" className="text-white/60 hover:text-white uppercase tracking-widest text-xs font-bold">
                Documentation
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="theme-primary" className="px-8">
                Get Started
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </motion.header>

        {/* Hero Content */}
        <div className="px-6 pt-20 pb-20 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center text-left">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="hero-text"
          >
            <h1 className="mb-8">
              XE<br />RON
            </h1>

            <p className="text-lg text-white/60 max-w-lg mb-12 leading-relaxed">
              A distributed execution kernel built for low-latency high-performance computing. 
              Parallelize tasks across localized clusters with zero overhead.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Link href="/dashboard">
                <Button size="lg" variant="theme-primary" className="h-16 px-12 text-base">
                  Run Project
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button size="lg" variant="theme-secondary" className="h-16 px-12 text-base">
                  View Source
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="terminal-box font-mono text-sm leading-loose"
          >
            <div className="text-white/80">
              <span className="text-accent">$</span> git clone roshikhan/xeron<br />
              <span className="text-accent">$</span> cd xeron && npm install<br />
              <span className="text-accent">$</span> npm run build<br />
              <span className="text-accent">$</span> xeron start --cluster-id 3025<br />
              <br />
              <span className="text-green-400">[SUCCESS]</span> Node initialized.<br />
              <span className="text-green-400">[INFO]</span> 12.4 Tflops available.<br />
              <span className="text-green-400">[INFO]</span> Listening on port 8080...
            </div>
          </motion.div>
        </div>

        {/* Stats Footer */}
        <div className="border-t border-white/10 px-6 py-12 max-w-7xl mx-auto flex flex-wrap gap-12 md:gap-24">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-2">{stat.label}</span>
              <span className="text-2xl font-bold stat-value text-white">{stat.value}</span>
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="px-4 py-20 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Everything You Need</span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">
              Powerful features to supercharge your productivity and creativity.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-6 rounded-2xl glass hover:bg-white/[0.06] transition-all"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* How It Works */}
        <div className="px-4 py-20 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">How It Works</span>
            </h2>
            <p className="text-white/50">Get started in seconds</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {howItWorks.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative p-8 rounded-2xl glass"
              >
                <div className="text-6xl font-bold text-white/5 absolute top-4 right-6">{step.step}</div>
                <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
                <p className="text-white/40">{step.description}</p>
                {i < howItWorks.length - 1 && (
                  <ChevronRight className="w-6 h-6 text-white/20 absolute right-[-24px] top-1/2 -translate-y-1/2 hidden md:block" />
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="px-4 py-20 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-12 rounded-3xl glass-strong relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-cyan-500/20" />
            <div className="relative z-10">
              <h2 className="text-4xl font-bold text-white mb-4">Ready to Transform Your Workflow?</h2>
              <p className="text-white/50 mb-8 max-w-lg mx-auto">
                Join thousands of users already leveraging XERON's autonomous AI capabilities.
              </p>
              <Link href="/dashboard">
                <Button size="lg" className="h-14 px-10 text-lg bg-gradient-to-r from-blue-600 to-cyan-500">
                  Get Started Free
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}