import Link from "next/link";
import Header from "@/components/Header";
import { ArrowRight, MapPin, Globe } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 lg:p-12">
        <div className="w-full max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">

          {/* Hero/Title Section */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wide uppercase">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Real-time Freight Analytics
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
              Logistics Cost Calculator
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get instant estimates for your international shipments with precision and transparency.
            </p>
          </div>

          {/* Route Display Card */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-blue-600/20 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative glass-effect rounded-2xl border border-border/50 p-6 md:p-8 shadow-sm">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">

                {/* Origin */}
                <div className="flex-1 flex flex-col items-center md:items-start space-y-2">
                  <div className="flex items-center gap-2 text-muted-foreground uppercase text-[10px] font-bold tracking-widest">
                    <MapPin className="h-3 w-3 text-primary" />
                    Origin Port
                  </div>
                  <div className="text-2xl font-bold text-slate-800">Guangzhou</div>
                  <div className="text-sm text-muted-foreground">CN CAN, China</div>
                </div>

                {/* Connection Line */}
                <div className="flex flex-col items-center justify-center gap-2">
                  <div className="h-px w-24 md:w-32 bg-gradient-to-r from-transparent via-border to-transparent relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white border border-border shadow-sm flex items-center justify-center">
                      <ArrowRight className="h-4 w-4 text-primary" />
                    </div>
                  </div>
                  <div className="text-[10px] font-bold text-primary/60 uppercase tracking-tighter">Ocean Freight</div>
                </div>

                {/* Destination */}
                <div className="flex-1 flex flex-col items-center md:items-end space-y-2">
                  <div className="flex items-center gap-2 text-muted-foreground uppercase text-[10px] font-bold tracking-widest">
                    <Globe className="h-3 w-3 text-blue-500" />
                    Destination Port
                  </div>
                  <div className="text-2xl font-bold text-slate-800 text-right">Jebel Ali</div>
                  <div className="text-sm text-muted-foreground">AE JEA, UAE</div>
                </div>

              </div>

              {/* Stats Bar */}
              <div className="mt-8 pt-6 border-t border-border/40 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-1">
                  <div className="text-[10px] font-bold text-muted-foreground uppercase">Estimated Transit</div>
                  <div className="text-sm font-semibold">22-26 Days</div>
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] font-bold text-muted-foreground uppercase">Next Sailing</div>
                  <div className="text-sm font-semibold">Oct 12, 2023</div>
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] font-bold text-muted-foreground uppercase">Carrier</div>
                  <div className="text-sm font-semibold">Maersk Line</div>
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] font-bold text-muted-foreground uppercase">Mode</div>
                  <div className="text-sm font-semibold">FCL (40ft)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Placeholder for Calculator Body */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 rounded-2xl border border-dashed border-border p-12 flex items-center justify-center text-muted-foreground bg-white/50">
              Calculator Input Form Placeholder
            </div>
            <div className="rounded-2xl border border-dashed border-border p-12 flex items-center justify-center text-muted-foreground bg-white/50">
              Breakdown Placeholder
            </div>
          </div>

        </div>
      </main>

      <footer className="border-t border-border/40 py-6 px-4 md:px-6">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© 2023 LogiCalc. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-primary transition-colors">Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
