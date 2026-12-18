"use client";

import React, { useState, useRef, useEffect } from "react";
import { Terminal as TermIcon } from "lucide-react";
import { motion } from "framer-motion";

export function TerminalConsole() {
  const [history, setHistory] = useState<string[]>([
    "IIT Bombay Techfest Core Terminal v4.8. Booting complete.",
    "Type 'help' to see active deck commands."
  ]);
  const [input, setInput] = useState("");
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const isMounted = useRef(false);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const cmd = input.trim().toLowerCase();
    let response: string[] = [];

    switch (cmd) {
      case "help":
        response = [
          "Available terminal commands:",
          "  help     - List portal commands.",
          "  sysinfo  - Fetch Techfest core servers diagnostic matrix.",
          "  schedule - Print main schedule details for Day 1-3.",
          "  register - Simulate a secure attendee pass generation.",
          "  clear    - Clear console logs."
        ];
        break;
      case "sysinfo":
        response = [
          "---------------------------------------------",
          "CORE HOSTNAME: TF-IITB-MAIN",
          "STATUS       : Online // 100% stable",
          "DATABASE LINK: IITB Neural Cloud Cluster",
          "ENCRYPTION   : SHA-512 Quantum Shielded",
          "---------------------------------------------"
        ];
        break;
      case "schedule":
        response = [
          "IIT Bombay Techfest Schedule Matrix:",
          "  DAY 1: Robowars Prelims // Cybersecurity Keynote // Space Tech Expo",
          "  DAY 2: International Coding Contest // Humanoid Demos // DJ Night",
          "  DAY 3: Robowars Finals // Quantum Labs // Drone Light Show Finale"
        ];
        break;
      case "register":
        response = [
          "Generating token key path...",
          "[SYS] Processing virtual ticket request...",
          "[SUCCESS] Virtual Ticket Registered: TF-2026-IITB."
        ];
        break;
      case "clear":
        setHistory([]);
        setInput("");
        return;
      default:
        response = [`Command not recognized: '${cmd}'. Enter 'help' for support.`];
        break;
    }

    setHistory((prev) => [...prev, `> ${input}`, ...response]);
    setInput("");
  };

  useEffect(() => {
    if (!isMounted.current) {
      isMounted.current = true;
      return;
    }
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  return (
    <section id="terminal" className="py-20 relative bg-cyber-black flex items-center justify-center">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(0,255,102,0.04)_0%,transparent_60%)] pointer-events-none" />
      
      <div className="max-w-4xl w-full mx-auto px-6">
        <div className="text-center mb-12 space-y-4">
          <div className="font-mono text-xs text-cyber-green uppercase tracking-widest">// CORTICAL TERMINAL ACCESS</div>
          <h2 className="font-mono text-2xl md:text-3xl font-extrabold text-cyber-white tracking-tight">
            INTERACTIVE <span className="text-cyber-green cyber-glow">SYSTEM TERMINAL</span>
          </h2>
          <p className="text-cyber-gray max-w-lg mx-auto text-sm font-sans">
            Directly interface with the Techfest network. Query the schedule, check core systems status, and register passes.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="w-full bg-cyber-dark border border-cyber-green/30 rounded-lg overflow-hidden cyber-glow-border shadow-2xl flex flex-col font-mono text-xs md:text-sm"
        >
          <div className="flex items-center gap-2 px-4 py-3 bg-cyber-black border-b border-cyber-green/20">
            <TermIcon className="w-4 h-4 text-cyber-green animate-pulse" />
            <span className="text-cyber-gray font-bold">root@techfest-core:~</span>
          </div>

          <div className="h-64 overflow-y-auto p-6 space-y-2 text-cyber-green bg-cyber-black/90 flex flex-col">
            {history.map((line, idx) => (
              <div key={idx} className="whitespace-pre-wrap leading-relaxed">
                {line}
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>

          <form onSubmit={handleCommand} className="flex border-t border-cyber-green/20 bg-cyber-black">
            <span className="pl-4 py-3 text-cyber-green font-bold select-none">&gt;</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-transparent px-2 py-3 text-cyber-green focus:outline-none placeholder-cyber-green-dark"
              placeholder="enter bios command..."
            />
            <button type="submit" className="hidden" />
          </form>
        </motion.div>
      </div>
    </section>
  );
}
