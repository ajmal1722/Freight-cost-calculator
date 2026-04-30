"use client";

import { QuoteFormValues } from "@/types/quote";
import { calculateFreightQuote } from "@/lib/calculator";
import { formatCurrency } from "@/lib/utils";
import { Info } from "lucide-react";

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
    <div className="relative h-full flex flex-col">
      <div className="relative bg-white rounded-[2.5rem] border border-slate-200 p-8 md:p-10 h-full flex flex-col space-y-10 shadow-sm animate-in fade-in duration-500">
        
        <BreakdownHeader />
        
        <div className="flex-1 space-y-10">
          <div className="space-y-4">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Chargeable Volume</span>
            <ChargeableSection 
              weightCBM={breakdown.weightCBM}
              volume={values.volume}
              chargeableCBM={breakdown.chargeableCBM}
            />
          </div>

          <div className="space-y-4">
            <CostBreakdown 
              freightCost={breakdown.freightCost}
              documentationFee={breakdown.documentationFee}
            />
          </div>
        </div>

        <div className="space-y-6 pt-4">
          <TotalSection totalAmount={formatCurrency(breakdown.totalCost)} />
          
          <div className="flex items-start justify-center gap-3 px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100">
            <Info className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
            <p className="text-[10px] font-medium leading-relaxed text-slate-400 text-center max-w-[280px]">
              Quotes are based on standard tariff rates. Final costs may vary based on specific port surcharges and cargo dimensions at the time of shipping.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FreightCostBreakdown;
