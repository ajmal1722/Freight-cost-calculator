import { useMemo, ReactElement } from "react";
import { QuoteFormValues } from "@/types/quote";
import { calculateFreightQuote } from "@/lib/calculator";
import { Info, Calculator, Receipt } from "lucide-react";

interface QuoteBreakdownProps {
  values: QuoteFormValues | null;
}

const QuoteBreakdown = ({ values }: QuoteBreakdownProps): ReactElement => {
  // Used useMemo to avoid recalculating unnecessarily
  const breakdown = useMemo(() => {
    if (!values || !values.weight || !values.volume) return null;
    return calculateFreightQuote(values);
  }, [values]);

  if (!breakdown) {
    return (
      <div className="rounded-xl border-2 border-dashed border-border/60 p-12 flex flex-col items-center justify-center gap-4 text-muted-foreground bg-white/40 h-full group hover:border-primary/40 transition-colors">
        <div className="h-12 w-12 rounded-xl bg-muted flex items-center justify-center group-hover:bg-primary/5 transition-colors">
          <Calculator className="h-6 w-6" />
        </div>
        <div className="text-center">
          <p className="font-bold text-slate-700">Cost Breakdown</p>
          <p className="text-xs max-w-[200px]">Fill in cargo details to see your instant quotation breakdown.</p>
        </div>
      </div>
    );
  }

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);

  return (
    <div className="bg-white rounded-xl border border-border/60 shadow-premium overflow-hidden h-full flex flex-col animate-in fade-in zoom-in-95 duration-500">
      <div className="p-6 border-b border-border/40 bg-slate-50/50 flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-slate-800 font-bold">
          <Receipt className="h-4 w-4 text-primary" />
          Quote Summary
        </h3>
        <span className="text-[10px] font-bold bg-success/10 text-success px-2 py-1 rounded uppercase tracking-wider">Estimated</span>
      </div>

      <div className="p-8 flex-1 space-y-6">
        {/* Main Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-border/40">
            <p className="label-sm mb-1">Chargeable Vol.</p>
            <p className="value-md">{breakdown.chargeableCBM.toFixed(2)} CBM</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-border/40">
            <p className="label-sm mb-1">Weight Ratio</p>
            <p className="value-md">{breakdown.weightCBM.toFixed(2)} CBM</p>
          </div>
        </div>

        {/* Detailed Items */}
        <div className="space-y-4">
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground flex items-center gap-1.5">
              Ocean Freight Cost
              <Info className="h-3 w-3 cursor-help" />
            </span>
            <span className="font-bold text-slate-700">{formatCurrency(breakdown.freightCost)}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground">Local Documentation</span>
            <span className="font-bold text-slate-700">{formatCurrency(breakdown.documentationFee)}</span>
          </div>
        </div>
      </div>

      {/* Total Section */}
      <div className="p-8 pt-0 mt-auto">
        <div className="p-6 rounded-xl bg-primary/5 border border-primary/10 flex flex-col items-center gap-1">
          <p className="label-sm text-primary">Total Landed Cost</p>
          <p className="text-3xl font-black text-slate-900 tracking-tight">
            {formatCurrency(breakdown.totalCost)}
          </p>
        </div>
        <p className="text-center text-[10px] text-muted-foreground mt-4 italic">
          *Rates exclude destination customs duties and taxes.
        </p>
      </div>
    </div>
  );
};

export default QuoteBreakdown;
