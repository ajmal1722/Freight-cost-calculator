import { ReactElement } from "react";
import { Info, ArrowRight } from "lucide-react";

interface CargoInsightProps {
  isWeightDriven: boolean;
  weight: number;
  weightCBM: number;
}

const CargoInsight = ({ isWeightDriven, weight, weightCBM }: CargoInsightProps): ReactElement => {
  return (
    <div className="bg-primary/5 rounded-2xl p-5 border border-primary/10 relative overflow-hidden group">
      <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-primary font-bold text-[10px] uppercase tracking-widest">
          <Info className="h-3 w-3" />
          Cargo Insight
        </div>
        
        <div className="flex flex-col gap-3">
          <p className="text-xs font-bold text-slate-700 leading-relaxed">
            Your shipment is <span className="text-primary">{isWeightDriven ? "Heavier" : "Bulkier"}</span> than the standard density. 
            We're using the <span className="underline decoration-primary/30 underline-offset-4">{isWeightDriven ? "Weight-based" : "Actual Volume"}</span> CBM to calculate the best rate.
          </p>

          <div className="flex items-center gap-2 pt-3 border-t border-primary/10">
            <span className="text-[10px] font-bold text-slate-500 uppercase">Calculation:</span>
            <div className="flex items-center gap-1.5 text-[10px] font-black text-primary">
              <span>{weight}kg</span>
              <span className="text-slate-400 font-medium">÷</span>
              <span>500</span>
              <ArrowRight className="h-2 w-2 text-slate-400" />
              <span>{weightCBM.toFixed(2)} CBM</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CargoInsight;
