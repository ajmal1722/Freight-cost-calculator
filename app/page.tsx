"use client";

import { useState, ReactElement } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import QuoteForm from "@/components/QuoteForm";
import QuoteBreakdown from "@/components/QuoteBreakdown";
import { ArrowRight, MapPin, Globe } from "lucide-react";
import { QuoteFormValues } from "@/types/quote";

const Home = (): ReactElement => {
  const [activeQuote, setActiveQuote] = useState<QuoteFormValues | null>(null);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 lg:p-12">
        <div className="w-full max-w-5xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">

          {/* Hero/Title Section */}
          <div className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-wider uppercase">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Real-time Freight Analytics
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">Logistics Cost Calculator</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Get instant estimates for your international shipments with precision and transparency across global trade lanes.
            </p>
          </div>

          {/* Route Display Card */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-indigo-600/20 rounded-[2rem] blur-xl opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-white rounded-xl border border-border/60 p-8 md:p-10 shadow-premium">
              <div className="flex flex-col md:flex-row items-center justify-between gap-12">

                {/* Origin */}
                <div className="flex-1 flex flex-col items-center md:items-start space-y-3">
                  <div className="label-sm flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-primary" />
                    Origin Port
                  </div>
                  <div className="value-lg">Guangzhou</div>
                  <div className="text-sm font-medium text-muted-foreground">CN CAN, China</div>
                </div>

                {/* Connection Line */}
                <div className="flex flex-col items-center justify-center gap-3">
                  <div className="h-px w-32 md:w-48 bg-gradient-to-r from-transparent via-border to-transparent relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-10 w-10 rounded-xl bg-white border border-border shadow-soft flex items-center justify-center transition-transform group-hover:rotate-12">
                      <ArrowRight className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                  <div className="text-[10px] font-bold text-primary tracking-[0.2em] uppercase">Ocean Freight</div>
                </div>

                {/* Destination */}
                <div className="flex-1 flex flex-col items-center md:items-end space-y-3">
                  <div className="label-sm flex items-center gap-2">
                    <Globe className="h-3.5 w-3.5 text-indigo-500" />
                    Destination Port
                  </div>
                  <div className="value-lg text-right">Jebel Ali</div>
                  <div className="text-sm font-medium text-muted-foreground">AE JEA, UAE</div>
                </div>

              </div>

              {/* Stats Bar */}
              <div className="mt-12 pt-8 border-t border-border/40 grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="space-y-2">
                  <div className="label-sm">Estimated Transit</div>
                  <div className="value-md flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-success"></span>
                    22-26 Days
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="label-sm">Next Sailing</div>
                  <div className="value-md">Oct 12, 2023</div>
                </div>
                <div className="space-y-2">
                  <div className="label-sm">Carrier</div>
                  <div className="value-md text-primary">Maersk Line</div>
                </div>
                <div className="space-y-2">
                  <div className="label-sm">Mode</div>
                  <div className="value-md bg-muted px-2 py-0.5 rounded text-[11px] inline-block">FCL (40ft)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Calculator Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7">
              <QuoteForm onUpdate={setActiveQuote} />
            </div>
            <div className="lg:col-span-5">
              <QuoteBreakdown values={activeQuote} />
            </div>
          </div>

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