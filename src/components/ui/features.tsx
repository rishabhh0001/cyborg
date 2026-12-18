"use client";

import React from "react";
import { motion } from "framer-motion";
import { Eye, Shield, Cpu, Wifi, Layers } from "lucide-react";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
  stat?: string;
  statLabel?: string;
  gridClass?: string;
}

function FeatureCard({ icon, title, desc, stat, statLabel, gridClass = "" }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        y: { type: "spring", stiffness: 100, damping: 15 },
        opacity: { duration: 0.5 }
      }}
      whileHover={{ y: -5 }}
      className={`group relative p-6 bg-cyber-dark/40 backdrop-blur-md rounded-xl border border-cyber-green/10 hover:border-cyber-green/40 shadow-2xl flex flex-col justify-between overflow-hidden cursor-pointer ${gridClass} cyber-glow-border-hover`}
    >
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyber-green/30 to-transparent group-hover:via-cyber-green transition-all duration-500" />
      
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="p-3 bg-cyber-green-dark/10 border border-cyber-green/20 rounded-lg text-cyber-green group-hover:bg-cyber-green group-hover:text-cyber-black transition-all duration-300">
            {icon}
          </div>
          <span className="font-mono text-[10px] tracking-widest text-cyber-green opacity-40 group-hover:opacity-100 transition-opacity">
            TRACK_ACTIVE
          </span>
        </div>

        <div className="space-y-2">
          <h3 className="font-mono text-lg font-bold text-cyber-white tracking-wide group-hover:text-cyber-green transition-colors">
            {title}
          </h3>
          <p className="text-sm text-cyber-gray leading-relaxed font-sans">
            {desc}
          </p>
        </div>
      </div>

      {stat && (
        <div className="mt-6 pt-4 border-t border-cyber-green/5 font-mono flex items-end justify-between">
          <div>
            <div className="text-[10px] text-cyber-gray tracking-wider uppercase">{statLabel || "METRIC"}</div>
            <div className="text-xl font-bold text-cyber-green cyber-glow">{stat}</div>
          </div>
          <div className="text-cyber-green/30 group-hover:text-cyber-green transition-colors">
            <Layers className="w-4 h-4" />
          </div>
        </div>
      )}
    </motion.div>
  );
}

export function Features() {
  return (
    <section id="events" className="py-24 relative bg-cyber-black overflow-hidden">
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-cyber-green/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="font-mono text-xs text-cyber-green uppercase tracking-widest">
            // CORE EVENT SECTIONS
          </div>
          <h2 className="font-mono text-3xl md:text-4xl font-extrabold text-cyber-white tracking-tight">
            FESTIVAL <span className="text-cyber-green cyber-glow">MAJOR TRACKS</span>
          </h2>
          <p className="text-cyber-gray max-w-xl mx-auto text-sm sm:text-base font-sans">
            Dive into complex hardware contests, expert hands-on workshops, and mind-expanding exhibitions from international teams.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px] md:auto-rows-[280px]">
          
          <FeatureCard
            icon={<Eye className="w-6 h-6" />}
            title="INTERNATIONAL EXHIBITIONS"
            desc="Explore cutting-edge innovations in space exploration, defense machinery, advanced robotics, and humanoid artificial intelligence from research teams globally."
            stat="20+ NATIONS"
            statLabel="EXHIBITORS"
            gridClass="md:col-span-2"
          />

          <FeatureCard
            icon={<Cpu className="w-6 h-6" />}
            title="TECHFEST ROBOWARS"
            desc="Behold massive steel combatants battle inside India's largest armored combat cage. 60kg machines fighting to final annihilation."
            stat="₹1,000,000"
            statLabel="ROBO_POOL"
          />

          <FeatureCard
            icon={<Wifi className="w-6 h-6" />}
            title="HANDS-ON WORKSHOPS"
            desc="Upgrade your knowledge with direct labs led by industry masters. Deep dives in Cybersecurity, Quantum Mechanics, and Deep Neural Networks."
            stat="40+ SESSIONS"
            statLabel="WORKSHOPS"
          />

          <FeatureCard
            icon={<Shield className="w-6 h-6" />}
            title="COMPETITIONS & HACKATHONS"
            desc="Put your logic to the ultimate test. Take part in the International Coding Contest, autonomous drone racing, aerospace design battles, and global finance summits."
            stat="15+ SECTORS"
            statLabel="CONTESIS"
            gridClass="md:col-span-2"
          />

        </div>
      </div>
    </section>
  );
}
