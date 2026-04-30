import { ShieldCheck, Info, TrendingUp } from "lucide-react";
import { Label, Value } from "../ui/Typography";

interface TotalSectionProps {
  totalAmount: string;
}

const TotalSection = ({ totalAmount }: TotalSectionProps) => (
  <div className="relative group">
    {/* Animated glow effect */}
    <div className="absolute -inset-1.5 bg-gradient-to-r from-primary/30 to-indigo-600/30 rounded-[2.5rem] blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-500 animate-pulse" />

    <div className="relative bg-white border border-slate-100 rounded-[2.2rem] p-8 md:p-10 flex flex-col items-center gap-6 shadow-premium overflow-hidden group-hover:shadow-2xl transition-all duration-700">

      {/* Decorative Shimmer Animation */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-primary/[0.03] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />

      <div className="flex items-center gap-2 text-primary uppercase tracking-[0.3em] text-[10px] font-black animate-in fade-in slide-in-from-top-2 duration-1000">
        <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center">
          <ShieldCheck className="h-3 w-3" />
        </div>
        <span>Final Estimated Total</span>
      </div>

      <div className="relative text-center">
        <div className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter tabular-nums drop-shadow-sm select-none">
          {totalAmount}
        </div>
        <div className="flex items-center justify-center gap-2 mt-2">
          <TrendingUp className="h-3.5 w-3.5 text-success" />
          <span className="text-[10px] font-bold text-success uppercase tracking-widest">Rate Guaranteed</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full pt-6 border-t border-slate-50 relative z-10">
        <div className="flex flex-col items-center p-3 rounded-2xl bg-slate-50/50 border border-slate-100 group-hover:bg-white group-hover:shadow-sm transition-all duration-500">
          <div className="flex items-center gap-1.5 mb-1">
            <Info className="h-3 w-3 text-slate-400" />
            <Label className="text-[9px] text-slate-400">Validity</Label>
          </div>
          <Value className="text-xs font-black">14 Days</Value>
        </div>
        <div className="flex flex-col items-center p-3 rounded-2xl bg-slate-50/50 border border-slate-100 group-hover:bg-white group-hover:shadow-sm transition-all duration-500">
          <div className="flex items-center gap-1.5 mb-1">
            <Label className="text-[9px] text-slate-400">Currency</Label>
          </div>
          <Value className="text-xs font-black">USD / LCL</Value>
        </div>
      </div>

      {/* Floating Sparkle Decoration */}
      <div className="absolute bottom-4 right-4 opacity-10 group-hover:opacity-30 transition-opacity">
        <ShieldCheck className="h-12 w-12 text-primary" />
      </div>
    </div>
  </div>
);

export default TotalSection;
