'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Brain, Zap, Calendar, Database, Shield, Cpu, MessageSquare, Layers, Check, Rocket, Crown, Star } from 'lucide-react';
import { PLANS } from '@/lib/integrations';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';

const features = [
  {
    icon: Brain,
    title: 'Persistent Memory',
    description: 'XERON remembers everything across conversations. Facts, preferences, and context persist forever.',
    color: 'from-purple-500 to-violet-600',
  },
  {
    icon: Zap,
    title: '20+ Skills',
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
    title: '1000+ Models',
    description: 'Access to every major AI model: GPT-4o, Claude, Llama, Gemini, Mistral, and 900+ more.',
    color: 'from-blue-500 to-cyan-600',
  },
  {
    icon: Database,
    title: 'Self-Learning',
    description: 'XERON learns from your corrections and patterns, continuously improving its responses.',
    color: 'from-rose-500 to-pink-600',
  },
  {
    icon: Shield,
    title: 'Decentralized Auth',
    description: 'No passwords. Connect your wallet on Base chain. Your data, your keys, your agent.',
    color: 'from-indigo-500 to-blue-600',
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export function Features() {
  return (
    <section className="relative py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tighter">
            <span className="text-accent">Autonomous Intelligence</span>
          </h2>
          <p className="text-lg text-white/40 max-w-2xl mx-auto">
            A fully autonomous AI agent that thinks, remembers, learns, and executes tasks on your behalf.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={item}
              className="group p-8 border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-300 hover:border-accent/30"
            >
              <div className={`w-12 h-12 bg-accent flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 uppercase tracking-tight">{feature.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { label: 'AI Models', value: '1,000+' },
            { label: 'Built-in Skills', value: '20+' },
            { label: 'Latency', value: '0.04ms' },
            { label: 'Throughput', value: '840 GB/s' },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-8 border border-white/10 bg-white/[0.02]">
              <div className="text-3xl font-black text-accent mb-2 stat-value">{stat.value}</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-white/40">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Pricing Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-32"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tighter">
              <span className="text-accent">Simple Pricing</span>
            </h2>
            <p className="text-lg text-white/40 max-w-2xl mx-auto">
              Start free and upgrade as you grow. All paid plans include a 7-day free trial.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PLANS.map((plan) => {
              const Icon = plan.id === 'free' ? Check : plan.id === 'starter' ? Zap : plan.id === 'pro' ? Rocket : Crown;
              return (
                <div
                  key={plan.id}
                  className={`relative p-8 border transition-all ${
                    plan.popular
                      ? 'border-accent bg-accent/5'
                      : 'border-white/10 bg-white/[0.02]'
                  }`}
                >
                  {plan.popular && (
                    <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-black rounded-none font-bold uppercase tracking-widest text-[10px]">
                      Most Popular
                    </Badge>
                  )}
                  <div className="flex items-center gap-2 mb-4">
                    <Icon className={`w-5 h-5 ${plan.popular ? 'text-accent' : 'text-white/60'}`} />
                    <h3 className="text-lg font-bold text-white uppercase tracking-tight">{plan.name}</h3>
                  </div>
                  <div className="mb-6">
                    <span className="text-4xl font-black text-white stat-value">${plan.price}</span>
                    <span className="text-sm text-white/40 uppercase tracking-widest ml-2">/{plan.period}</span>
                  </div>
                  <div className="space-y-3 mb-8">
                    {plan.features.slice(0, 4).map((feature) => (
                      <div key={feature} className="flex items-center gap-2 text-sm text-white/70">
                        <Check className="w-4 h-4 text-accent flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  <Link href="/dashboard" className="block">
                    <Button
                      className="w-full h-12"
                      variant={plan.popular ? 'theme-primary' : 'theme-secondary'}
                    >
                      {plan.id === 'free' ? 'Get Started' : 'Start Trial'}
                    </Button>
                  </Link>
                </div>
              );
            })}
          </div>

          <p className="text-center text-sm text-white/30 mt-6">
            All plans require a Base wallet. No credit card required for free tier.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
