"use client";

import { QuoteFormValues } from "@/types/quote";
import { calculateFreightQuote } from "@/lib/calculator";
import { formatCurrency } from "@/lib/utils";
import { Info, HelpCircle } from "lucide-react";

import EmptyState from "./breakdown/EmptyState";
import BreakdownHeader from "./breakdown/BreakdownHeader";
import ChargeableSection from "./breakdown/ChargeableSection";
import CostBreakdown from "./breakdown/CostBreakdown";
import TotalSection from "./breakdown/TotalSection";

interface FreightCostBreakdownProps {
  values: QuoteFormValues | null;
}

const FreightCostBreakdown = ({ values }: FreightCostBreakdownProps) => {
  const breakdown = values ? calculateFreightQuote(values) : null;

  if (!breakdown || !values) {
    return <EmptyState />;
  }

  return (
    <div className="relative h-full flex flex-col group/container">
      {/* Premium Outer Glow */}
      <div className="absolute -inset-2 bg-gradient-to-r from-primary/5 to-indigo-600/5 rounded-[3rem] blur-2xl opacity-0 group-hover/container:opacity-100 transition-opacity duration-1000" />
      
      <div className="relative bg-white/80 backdrop-blur-xl rounded-[2.5rem] border border-slate-200/60 shadow-premium p-8 md:p-10 h-full flex flex-col space-y-10 animate-in fade-in slide-in-from-right-12 duration-1000">
        
        <BreakdownHeader />
        
        <div className="flex-1 space-y-12">
          {/* Section: Analytical Matrix */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Dimension Analysis</span>
              <HelpCircle className="h-3 w-3 text-slate-300" />
            </div>
            <ChargeableSection 
              weightCBM={breakdown.weightCBM}
              volume={values.volume}
              chargeableCBM={breakdown.chargeableCBM}
            />
          </div>

          {/* Section: Fiscal Breakdown */}
          <div className="space-y-4">
            <CostBreakdown 
              freightCost={breakdown.freightCost}
              documentationFee={breakdown.documentationFee}
            />
          </div>
        </div>

        {/* Section: Monetary Conclusion */}
        <div className="space-y-6 pt-4">
          <TotalSection totalAmount={formatCurrency(breakdown.totalCost)} />
          
          <div className="flex items-start justify-center gap-3 px-6 py-4 rounded-2xl bg-slate-50/50 border border-slate-100">
            <Info className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <p className="text-[10px] font-medium leading-relaxed text-slate-400 text-center max-w-[280px]">
              This quotation is generated based on standard FCL rates. Final landed cost is subject to port-specific surcharges and actual dimensions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FreightCostBreakdown;
