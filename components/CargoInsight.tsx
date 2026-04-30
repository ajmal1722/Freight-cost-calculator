import { Info, ArrowRight } from "lucide-react";
import { Label } from "./ui/Typography";

interface CargoInsightProps {
  isWeightDriven: boolean;
  weight: number;
  weightCBM: number;
}

const CargoInsight = ({ isWeightDriven, weight, weightCBM }: CargoInsightProps) => {
  return (
    <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 relative overflow-hidden group">
      <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-primary font-bold text-[10px] uppercase tracking-widest">
          <Info className="h-3 w-3" />
          <span>Cargo Insight</span>
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-xs font-bold text-slate-700 leading-relaxed">
            Shipment density is <span className="text-primary">{isWeightDriven ? "Heavier" : "Bulkier"}</span> than standard. 
            Calculating rate based on <span className="underline decoration-primary/30 underline-offset-4">{isWeightDriven ? "Volumetric Weight" : "Actual Volume"}</span>.
          </p>

          <div className="flex items-center gap-2 pt-3 border-t border-slate-200/60">
            <Label className="text-[9px]">Logic</Label>
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-primary bg-white px-2 py-1 rounded-lg border border-slate-100 shadow-sm">
              <span>{weight}kg</span>
              <span className="text-slate-300">÷</span>
              <span>500</span>
              <ArrowRight className="h-2 w-2 text-slate-300" />
              <span>{weightCBM.toFixed(2)} CBM</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CargoInsight;
