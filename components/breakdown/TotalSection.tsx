import { Receipt, Info } from "lucide-react";
import { Label, Value } from "../ui/Typography";

interface TotalSectionProps {
  totalAmount: string;
}

const TotalSection = ({ totalAmount }: TotalSectionProps) => (
  <div className="relative group">
    <div className="relative bg-white border border-slate-200 rounded-[2rem] p-8 md:p-10 flex flex-col items-center gap-6 shadow-sm overflow-hidden">
      
      <div className="flex items-center gap-2 text-slate-500 uppercase tracking-[0.2em] text-[10px] font-bold">
        <Receipt className="h-4 w-4" />
        <span>Estimated Total Cost</span>
      </div>

      <div className="relative text-center">
        <div className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter tabular-nums select-none">
          {totalAmount}
        </div>
        <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest mt-2">
          USD Equivalent
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full pt-6 border-t border-slate-100">
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-1.5 mb-1">
            <Info className="h-3 w-3 text-slate-300" />
            <Label className="text-[8px] text-slate-400">Validity</Label>
          </div>
          <Value className="text-xs font-bold">14 Days</Value>
        </div>
        <div className="flex flex-col items-center border-l border-slate-100">
          <Label className="text-[8px] text-slate-400 mb-1">Payment</Label>
          <Value className="text-xs font-bold">Prepaid</Value>
        </div>
      </div>
    </div>
  </div>
);

export default TotalSection;
