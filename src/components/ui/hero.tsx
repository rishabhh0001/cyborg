"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, ShieldAlert, Cpu, Sparkles } from "lucide-react";
import { MatrixRain } from "./matrix-rain";

export function Hero() {
  const [logs, setLogs] = useState<string[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [progress, setProgress] = useState(0);

  const startSimulation = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setProgress(0);
    setLogs(["[INIT] Connecting to neural bridge...", "[SYNC] Synchronizing cortical nodes..."]);
  };

  useEffect(() => {
    if (!isSimulating) return;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.floor(Math.random() * 15) + 5;
        if (next >= 100) {
          clearInterval(timer);
          setLogs((l) => [
            ...l,
            `[COMPLETED] Synaptic integration 100% stable.`,
            `[STATUS] System running at 450 TFLOPS.`
          ]);
          setIsSimulating(false);
          return 100;
        }
        
        if (next > 20 && next < 40 && !logs.includes("[BRIDGE] Enhancing visual cortex pathways...")) {
          setLogs((l) => [...l, "[BRIDGE] Enhancing visual cortex pathways..."]);
        } else if (next > 50 && next < 70 && !logs.includes("[SYS] Overclocking cerebellum reflex engine...")) {
          setLogs((l) => [...l, "[SYS] Overclocking cerebellum reflex engine..."]);
        } else if (next > 80 && next < 95 && !logs.includes("[MEM] Loading cognitive auxiliary cache...")) {
          setLogs((l) => [...l, "[MEM] Loading cognitive auxiliary cache..."]);
        }

        return next;
      });
    }, 400);

    return () => clearInterval(timer);
  }, [isSimulating, logs]);

  return (
    <section id="core" className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden cyber-grid">
      <MatrixRain />

      <div className="absolute inset-0 bg-gradient-to-b from-cyber-black via-transparent to-cyber-black pointer-events-none" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,102,0.07)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-8 text-left"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyber-green/30 bg-cyber-green/5 font-mono text-xs text-cyber-green uppercase tracking-widest animate-pulse">
            <Sparkles className="w-3.5 h-3.5" />
            V4.8.0 NEURAL SYNC ACTIVE
          </div>

          <h1 className="font-mono text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-cyber-white leading-tight">
            UPGRADE YOUR <br className="hidden sm:inline" />
            <span className="text-cyber-green cyber-glow">HUMAN OPERATING</span> <br />
            SYSTEM.
          </h1>

          <p className="text-cyber-gray text-base sm:text-lg font-sans max-w-xl leading-relaxed">
            Welcome to the threshold of machine intelligence and organic synergy. 
            Overclock your cognition, armor your nervous system, and unlock 360-degree sensory amplification. 
            The cyborg future isn't designed. It is installed.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 font-mono">
            <button 
              onClick={startSimulation}
              disabled={isSimulating}
              className="px-8 py-4 bg-cyber-green text-cyber-black font-bold rounded-md hover:shadow-[0_0_25px_rgba(0,255,102,0.7)] transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
            >
              <Play className={`w-4 h-4 fill-current ${isSimulating ? "animate-spin" : ""}`} />
              {isSimulating ? "INITIALIZING UPLOAD..." : "INITIALIZE SYNC"}
            </button>
            <a 
              href="#features"
              className="px-8 py-4 bg-cyber-black border border-cyber-green/40 text-cyber-green font-bold rounded-md hover:bg-cyber-green/10 hover:border-cyber-green transition-all duration-300 flex items-center justify-center gap-2"
            >
              SYSTEM_SPECS.pdf
            </a>
          </div>

          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-cyber-green/10 font-mono text-xs text-cyber-gray">
            <div>
              <div className="text-cyber-green font-bold text-lg cyber-glow">99.8%</div>
              <div>SYNC STABILITY</div>
            </div>
            <div>
              <div className="text-cyber-green font-bold text-lg cyber-glow">&lt; 0.2ms</div>
              <div>SYNAPTIC LATENCY</div>
            </div>
            <div>
              <div className="text-cyber-green font-bold text-lg cyber-glow">4.8 PFLOPS</div>
              <div>COGNITIVE THROUGHPUT</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative w-full aspect-video sm:aspect-square max-h-[500px] border border-cyber-green/30 bg-cyber-dark/85 backdrop-blur-md rounded-lg overflow-hidden cyber-glow-border shadow-2xl flex flex-col font-mono text-sm"
        >
          <div className="flex items-center justify-between px-4 py-3 bg-cyber-black border-b border-cyber-green/20">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cyber-green" />
              <span className="text-xs text-cyber-gray font-bold">NEURAL_DECK_EMULATOR.exe</span>
            </div>
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
              <div className="w-2.5 h-2.5 rounded-full bg-cyber-green/30" />
            </div>
          </div>

          <div className="flex-1 p-6 flex flex-col justify-between overflow-y-auto space-y-4 text-cyber-green/80">
            <div className="space-y-2 text-xs md:text-sm">
              <p className="text-cyber-gray">&gt; systemctl start cyborg-neuron-sync.service</p>
              <p className="text-cyber-green">&gt; service status: ACTIVE (listening on port 2180)...</p>
              
              {logs.map((log, idx) => (
                <motion.p 
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {log}
                </motion.p>
              ))}
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs text-cyber-green">
                <span>[SYNC_PROGRESS]</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full h-2 bg-cyber-green-dark/30 rounded border border-cyber-green/20 overflow-hidden">
                <motion.div 
                  className="h-full bg-cyber-green shadow-[0_0_10px_#00ff66]"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-yellow-500/80">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>WARNING: DO NOT DISCONNECT BRAIN PLUG DURING INSTALLATION</span>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
