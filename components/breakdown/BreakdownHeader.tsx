import { Receipt } from "lucide-react";
import { Heading } from "../ui/Typography";

const BreakdownHeader = () => (
  <div className="flex items-center justify-between pb-8 border-b border-slate-100/80">
    <div className="space-y-1">
      <Heading className="flex items-center gap-2.5 text-xl font-black">
        <div className="p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 shadow-sm">
          <Receipt className="h-5 w-5" />
        </div>
        <span>Cost Analysis</span>
      </Heading>
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Freight Quotation</span>
      </div>
    </div>
    
    <div className="flex flex-col items-end gap-1.5">
      <div className="px-3 py-1 bg-slate-100 border border-slate-200 text-slate-600 rounded-lg flex items-center gap-1.5">
        <span className="text-[9px] font-bold uppercase tracking-widest">Standard Tariff</span>
      </div>
    </div>
  </div>
);

export default BreakdownHeader;
