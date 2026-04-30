import { Scale, Box as BoxIcon, ArrowRight } from "lucide-react";
import { Label } from "../ui/Typography";

interface ChargeableSectionProps {
  weightCBM: number;
  volume: number;
  chargeableCBM: number;
}

const ChargeableSection = ({ weightCBM, volume, chargeableCBM }: ChargeableSectionProps) => {
  const isWeightDriven = weightCBM > volume;

  return (
    <div className="bg-slate-50/50 rounded-[2rem] p-8 border border-slate-200 relative group overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/[0.02] to-transparent pointer-events-none" />

      <div className="space-y-6 relative">
        <div className="flex items-center justify-between">
          <Label className="text-slate-400 font-black tracking-[0.2em] text-[9px]">Chargeable Computation</Label>
          <div className="h-px flex-1 bg-slate-200/60 mx-4" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Weight Card */}
          <div className={`p-4 rounded-2xl border transition-all duration-500 ${isWeightDriven ? "bg-white border-primary/20 shadow-md ring-1 ring-primary/10" : "bg-transparent border-slate-200/50"}`}>
            <div className="flex items-center gap-2 mb-2">
              <Scale className={`h-3.5 w-3.5 ${isWeightDriven ? "text-primary" : "text-slate-300"}`} />
              <span className={`text-[10px] font-bold uppercase tracking-wider ${isWeightDriven ? "text-slate-700" : "text-slate-400"}`}>Weight-Based</span>
            </div>
            <p className={`text-lg font-black ${isWeightDriven ? "text-primary" : "text-slate-400"}`}>
              {weightCBM.toFixed(2)} <span className="text-[10px] opacity-40">CBM</span>
            </p>
          </div>

          {/* Volume Card */}
          <div className={`p-4 rounded-2xl border transition-all duration-500 ${!isWeightDriven ? "bg-white border-primary/20 shadow-md ring-1 ring-primary/10" : "bg-transparent border-slate-200/50"}`}>
            <div className="flex items-center gap-2 mb-2">
              <BoxIcon className={`h-3.5 w-3.5 ${!isWeightDriven ? "text-primary" : "text-slate-300"}`} />
              <span className={`text-[10px] font-bold uppercase tracking-wider ${!isWeightDriven ? "text-slate-700" : "text-slate-400"}`}>Actual Volume</span>
            </div>
            <p className={`text-lg font-black ${!isWeightDriven ? "text-primary" : "text-slate-400"}`}>
              {volume.toFixed(2)} <span className="text-[10px] opacity-40">CBM</span>
            </p>
          </div>
        </div>

        {/* Final Selection Row */}
        <div className="pt-6 border-t border-slate-200/60 flex items-center justify-between group-hover:scale-[1.02] transition-transform duration-500">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="h-5 w-5 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-primary/30 animate-in zoom-in duration-700">
                <ArrowRight className="h-3 w-3 text-white" />
              </div>
              <Label className="text-slate-900 font-black text-xs">Pivoted Volume</Label>
            </div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest pl-7">
              {isWeightDriven ? "Volumetric Optimized" : "Physical Dimension"}
            </p>
          </div>
          <div className="text-4xl font-black text-slate-900 tracking-tighter tabular-nums drop-shadow-sm">
            {chargeableCBM.toFixed(2)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChargeableSection;
