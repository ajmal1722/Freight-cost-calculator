import { ReactElement } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import RouteDetails from "@/components/RouteDetails";
import CalculatorContainer from "@/components/CalculatorContainer";

const Home = (): ReactElement => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 lg:p-12">
        <div className="w-full max-w-5xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <Hero />
          <RouteDetails />
          <CalculatorContainer />
        </div>
      </main>

      <footer className="border-t border-border/40 py-8 px-4 md:px-6 bg-white/50">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-[11px] font-medium text-muted-foreground">
          <p>© 2023 LogiCalc. Engineered for Global Commerce.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-primary transition-colors">Support Center</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;