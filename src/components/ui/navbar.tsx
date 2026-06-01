"use client";

import React, { useState, useEffect } from "react";
import { Cpu, Terminal, Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    console.log(
      `%c
 ▓█████▄  ▓█████  ▄████▄   ██▀███  ▓██   ██▓ ▓█████▄ 
 ▒██▀ ██▌ ▓█   ▀ ▒██▀ ▀█  ▓██ ▒ ██▒ ▒██  ██▒ ▒██▀ ██▌
 ░██   █▌ ▒███   ▒▓█    ▄ ▓██ ░▄█ ▒  ▒██ ██░ ░██   █▌
 ░▓█▄   ▌ ▒▓█  ▄ ▒▓▓▄ ▄██▒▒██▀▀█▄    ░ ▐██▓░ ░▓█▄   ▌
 ░▒████▓  ░▒████▒▒ ▓███▀ ░░██▓ ▒██▒  ░ ██▒▓░ ░▒████▓ 
  ▒▒▓  ▒  ░░ ▒░ ░░ ░▒ ▒  ░░ ▒▓ ░▒▓░   ██▒▒▒   ▒▒▓  ▒ 
  ░ ▒  ▒   ░ ░  ░  ░  ▒     ░▒ ░ ▒░ ░▓██ ░▒░   ░ ▒  ▒ 
  ░ ░  ░     ░   ░        ░░   ░  ▒ ░ ░       ░ ░  ░ 
    ░        ░  ░░ ░           ░      ░ ░       ░    
  ░              ░                              ░    
      IITB TECHFEST // PORT ONLINE
      Asia's Largest Science & Technology Festival.
      `,
      "color: #00ff66; font-family: monospace; font-weight: bold;"
    );

    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-cyber-black/70 backdrop-blur-md border-b border-cyber-green/20 py-4 shadow-[0_4px_30px_rgba(0,255,102,0.03)]" 
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="relative">
            <Cpu className="w-8 h-8 text-cyber-green group-hover:rotate-90 transition-transform duration-500" />
            <div className="absolute inset-0 bg-cyber-green/40 blur-md rounded-full group-hover:opacity-100 opacity-50 transition-opacity" />
          </div>
          <span className="font-mono text-xl font-bold tracking-widest text-cyber-white">
            TECHFEST<span className="text-cyber-green cyber-glow">.IITB</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 font-mono text-sm tracking-wide">
          {["CORE", "COMPETITIONS", "WORKSHOPS", "EXHIBITIONS", "TERMINAL"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase() === "competitions" || item.toLowerCase() === "workshops" || item.toLowerCase() === "exhibitions" ? "events" : item.toLowerCase()}`}
              className="text-cyber-gray hover:text-cyber-green transition-colors relative py-2 group"
            >
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyber-green group-hover:w-full transition-all duration-300 shadow-[0_0_8px_#00ff66]" />
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a
            href="#terminal"
            className="flex items-center gap-2 font-mono text-xs text-cyber-green px-4 py-2 border border-cyber-green/30 rounded-md hover:bg-cyber-green/10 transition-all duration-300"
          >
            <Terminal className="w-4 h-4" />
            SYS_SHELL
          </a>
          <button className="relative group px-5 py-2.5 bg-cyber-green text-cyber-black font-mono text-sm font-bold rounded-md overflow-hidden transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,255,102,0.6)]">
            <span className="relative z-10 flex items-center gap-1">
              GET TICKET <ArrowUpRight className="w-4 h-4" />
            </span>
            <div className="absolute inset-0 bg-cyber-green-glow opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-cyber-white hover:text-cyber-green transition-colors"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-cyber-black/95 backdrop-blur-lg border-b border-cyber-green/20"
          >
            <div className="px-6 py-6 flex flex-col gap-6 font-mono">
              {["CORE", "COMPETITIONS", "WORKSHOPS", "EXHIBITIONS", "TERMINAL"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase() === "competitions" || item.toLowerCase() === "workshops" || item.toLowerCase() === "exhibitions" ? "events" : item.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="text-lg text-cyber-gray hover:text-cyber-green transition-colors"
                >
                  &gt; {item}
                </a>
              ))}
              <hr className="border-cyber-green/10" />
              <div className="flex flex-col gap-4">
                <a
                  href="#terminal"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 font-mono text-sm text-cyber-green px-4 py-3 border border-cyber-green/30 rounded-md bg-cyber-green/5"
                >
                  <Terminal className="w-4 h-4" />
                  SYS_SHELL
                </a>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-full py-3 bg-cyber-green text-cyber-black font-mono font-bold rounded-md flex items-center justify-center gap-2"
                >
                  GET TICKET <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
