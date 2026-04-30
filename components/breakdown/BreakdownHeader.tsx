import { Receipt, Sparkles } from "lucide-react";
import { Heading } from "../ui/Typography";

const BreakdownHeader = () => (
  <div className="flex items-center justify-between pb-8 border-b border-slate-100/80 relative">
    <div className="space-y-1">
      <Heading className="flex items-center gap-2.5 text-xl font-black">
        <div className="p-2 rounded-xl bg-primary/10 text-primary shadow-sm ring-1 ring-primary/20">
          <Receipt className="h-5 w-5" />
        </div>
        <span>Cost Analysis</span>
      </Heading>
      <div className="flex items-center gap-2">
        <div className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Live Quote Engine</span>
      </div>
    </div>
    
    <div className="flex flex-col items-end gap-1.5">
      <div className="px-3 py-1 bg-slate-900 text-white rounded-lg flex items-center gap-1.5 shadow-lg shadow-slate-900/20">
        <Sparkles className="h-3 w-3 text-primary" />
        <span className="text-[9px] font-black uppercase tracking-widest">FCL PRO</span>
      </div>
      <span className="text-[9px] font-bold text-slate-300 uppercase tracking-tighter">REF: LGC-{Math.floor(Date.now() / 1000000)}</span>
    </div>
  </div>
);

export default BreakdownHeader;
