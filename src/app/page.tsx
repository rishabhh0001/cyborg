import { Navbar } from "@/components/ui/navbar";
import { Hero } from "@/components/ui/hero";
import { Features } from "@/components/ui/features";
import { TerminalConsole } from "@/components/ui/terminal";
import { Footer } from "@/components/ui/footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-cyber-black text-cyber-white selection:bg-cyber-green selection:text-cyber-black">
      <Navbar />

      <main className="flex-1 flex flex-col">
        <Hero />
        <Features />
        <TerminalConsole />
      </main>

      <Footer />
    </div>
  );
}
