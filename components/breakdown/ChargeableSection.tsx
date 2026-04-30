import { Scale, Box as BoxIcon } from "lucide-react";
import { Label } from "../ui/Typography";

interface ChargeableSectionProps {
  weightCBM: number;
  volume: number;
  chargeableCBM: number;
}

const ChargeableSection = ({ weightCBM, volume, chargeableCBM }: ChargeableSectionProps) => {
  const isWeightDriven = weightCBM > volume;

  return (
    <div className="bg-slate-50/50 rounded-[2rem] p-8 border border-slate-200 overflow-hidden">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Label className="text-slate-400 font-bold tracking-widest text-[9px]">Basis Comparison</Label>
          <div className="h-px flex-1 bg-slate-200 mx-4" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className={`p-4 rounded-2xl border transition-colors ${isWeightDriven ? "bg-white border-primary/20 shadow-sm" : "bg-transparent border-slate-200/50"}`}>
            <div className="flex items-center gap-2 mb-2">
              <Scale className={`h-3.5 w-3.5 ${isWeightDriven ? "text-primary" : "text-slate-300"}`} />
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Volumetric Weight</span>
            </div>
            <p className={`text-lg font-bold ${isWeightDriven ? "text-primary" : "text-slate-400"}`}>
              {weightCBM.toFixed(2)} <span className="text-[10px] opacity-40">CBM</span>
            </p>
          </div>

          <div className={`p-4 rounded-2xl border transition-colors ${!isWeightDriven ? "bg-white border-primary/20 shadow-sm" : "bg-transparent border-slate-200/50"}`}>
            <div className="flex items-center gap-2 mb-2">
              <BoxIcon className={`h-3.5 w-3.5 ${!isWeightDriven ? "text-primary" : "text-slate-300"}`} />
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Actual Volume</span>
            </div>
            <p className={`text-lg font-bold ${!isWeightDriven ? "text-primary" : "text-slate-400"}`}>
              {volume.toFixed(2)} <span className="text-[10px] opacity-40">CBM</span>
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-200 flex items-center justify-between">
          <div className="space-y-1">
            <Label className="text-slate-700 font-bold text-xs uppercase tracking-widest">Chargeable CBM</Label>
            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">
              {isWeightDriven ? "Using weight basis" : "Using volume basis"}
            </p>
          </div>
          <div className="text-4xl font-black text-slate-900 tracking-tighter tabular-nums">
            {chargeableCBM.toFixed(2)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChargeableSection;
