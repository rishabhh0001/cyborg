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
    setLogs(["[INIT] Pinging Techfest Central Core...", "[SYNC] Authenticating secure portal token..."]);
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
            `[COMPLETED] Simulated registration sequence stable.`,
            `[STATUS] Virtual pass generated: TF-2026-IITB.`
          ]);
          setIsSimulating(false);
          return 100;
        }
        
        if (next > 20 && next < 40 && !logs.includes("[SYS] Establishing secure node on IITB campus...")) {
          setLogs((l) => [...l, "[SYS] Establishing secure node on IITB campus..."]);
        } else if (next > 50 && next < 70 && !logs.includes("[SYS] Overclocking server node reflex engine...")) {
          setLogs((l) => [...l, "[SYS] Overclocking server node reflex engine..."]);
        } else if (next > 80 && next < 95 && !logs.includes("[MEM] Loading global workshop credentials...")) {
          setLogs((l) => [...l, "[MEM] Loading global workshop credentials..."]);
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
            IIT BOMBAY // DEC 2026
          </div>

          <h1 className="font-mono text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-cyber-white leading-tight">
            IIT BOMBAY <br className="hidden sm:inline" />
            <span className="text-cyber-green cyber-glow">TECHFEST</span> <br />
            2026.
          </h1>

          <p className="text-cyber-gray text-base sm:text-lg font-sans max-w-xl leading-relaxed">
            Welcome to Asia's largest science and technology festival. Overclock your logic, compete in massive robot warfare, collaborate with international teams, and attend expert workshops. The future is code, steel, and synapse.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 font-mono">
            <button 
              onClick={startSimulation}
              disabled={isSimulating}
              className="px-8 py-4 bg-cyber-green text-cyber-black font-bold rounded-md hover:shadow-[0_0_25px_rgba(0,255,102,0.7)] transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
            >
              <Play className={`w-4 h-4 fill-current ${isSimulating ? "animate-spin" : ""}`} />
              {isSimulating ? "PINGING PORTAL..." : "SIMULATE REGISTER"}
            </button>
            <a 
              href="#events"
              className="px-8 py-4 bg-cyber-black border border-cyber-green/40 text-cyber-green font-bold rounded-md hover:bg-cyber-green/10 hover:border-cyber-green transition-all duration-300 flex items-center justify-center gap-2"
            >
              EVENT_SCHEDULE.pdf
            </a>
          </div>

          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-cyber-green/10 font-mono text-xs text-cyber-gray">
            <div>
              <div className="text-cyber-green font-bold text-lg cyber-glow">175,000+</div>
              <div>ATTENDEES</div>
            </div>
            <div>
              <div className="text-cyber-green font-bold text-lg cyber-glow">250+</div>
              <div>UNIVERSITIES</div>
            </div>
            <div>
              <div className="text-cyber-green font-bold text-lg cyber-glow">₹8,000,000+</div>
              <div>PRIZE POOL</div>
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
              <span className="text-xs text-cyber-gray font-bold">TECHFEST_CORE_GATEWAY.exe</span>
            </div>
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
              <div className="w-2.5 h-2.5 rounded-full bg-cyber-green/30" />
            </div>
          </div>

          <div className="flex-1 p-6 flex flex-col justify-between overflow-y-auto space-y-4 text-cyber-green/80">
            <div className="space-y-2 text-xs md:text-sm">
              <p className="text-cyber-gray">&gt; systemctl start iitb-tf-portal.service</p>
              <p className="text-cyber-green">&gt; service status: RUNNING (listening on ports 80/443)...</p>
              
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
                <span>[CONNECT_PROGRESS]</span>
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
                <span>WARNING: ACTIVE CONNECTION REQUIRE STABLE INTERNET LINK</span>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
