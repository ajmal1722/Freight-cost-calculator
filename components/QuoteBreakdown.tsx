"use client";

import { useMemo, ReactElement } from "react";
import { QuoteFormValues } from "@/types/quote";
import { calculateFreightQuote } from "@/lib/calculator";
import { 
  Info, 
  Calculator, 
  Receipt, 
  ArrowRight, 
  ShieldCheck, 
  Scale, 
  Box as BoxIcon,
  Zap,
  TrendingUp,
  HelpCircle
} from "lucide-react";

interface QuoteBreakdownProps {
  values: QuoteFormValues | null;
}

const QuoteBreakdown = ({ values }: QuoteBreakdownProps): ReactElement => {
  const breakdown = useMemo(() => {
    if (!values || (!values.weight && !values.volume)) return null;
    return calculateFreightQuote(values);
  }, [values]);

  if (!breakdown) {
    return (
      <div className="rounded-[2rem] border-2 border-dashed border-border/40 p-12 flex flex-col items-center justify-center gap-6 text-muted-foreground bg-slate-50/50 h-full group hover:border-primary/30 transition-all duration-500">
        <div className="relative">
          <div className="absolute -inset-4 bg-primary/5 rounded-full blur-xl group-hover:bg-primary/10 transition-colors" />
          <div className="relative h-16 w-16 rounded-2xl bg-white border border-border shadow-soft flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
            <Calculator className="h-8 w-8 text-primary/40 group-hover:text-primary transition-colors" />
          </div>
        </div>
        <div className="text-center space-y-2">
          <p className="text-sm font-bold text-slate-700">Ready to calculate</p>
          <p className="text-xs max-w-[220px] leading-relaxed">
            Enter your cargo weight and volume to generate a detailed cost breakdown.
          </p>
        </div>
      </div>
    );
  }

  const formatCurrency = (amount: number) => 
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);

  const isWeightDriven = breakdown.weightCBM > (values?.volume || 0);

  return (
    <div className="bg-white rounded-[2rem] border border-border/60 shadow-premium overflow-hidden h-full flex flex-col animate-in fade-in slide-in-from-right-8 duration-700">
      {/* Header */}
      <div className="p-8 pb-6 flex items-center justify-between bg-gradient-to-b from-slate-50/80 to-transparent">
        <div className="space-y-1">
          <h3 className="flex items-center gap-2 text-slate-900 font-black tracking-tight">
            <Receipt className="h-5 w-5 text-primary" />
            Cost Analysis
          </h3>
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Quote Ref: LGC-{Math.floor(Math.random() * 9000) + 1000}</p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="text-[10px] font-black bg-primary/10 text-primary px-2.5 py-1 rounded-full uppercase tracking-tighter ring-1 ring-primary/20">
            FCL Shipment
          </span>
        </div>
      </div>

      <div className="px-8 flex-1 space-y-6">
        {/* Chargeable Basis Comparison */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Volume Logic</span>
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-slate-100 text-[9px] font-bold text-slate-600">
                <HelpCircle className="h-2.5 w-2.5" />
                Why?
              </div>
            </div>
            <div className="h-px flex-1 bg-border/40 mx-4" />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className={`p-4 rounded-2xl border transition-all duration-500 relative ${isWeightDriven ? "bg-primary/5 border-primary/20 ring-1 ring-primary/10" : "bg-slate-50 border-border/40"}`}>
              {isWeightDriven && (
                <div className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-primary text-white flex items-center justify-center shadow-lg animate-in zoom-in duration-300">
                  <TrendingUp className="h-3 w-3" />
                </div>
              )}
              <div className="flex items-center gap-2 mb-2">
                <Scale className={`h-3.5 w-3.5 ${isWeightDriven ? "text-primary" : "text-slate-400"}`} />
                <span className="label-sm text-[10px]">Weight Conversion</span>
              </div>
              <p className={`value-md ${isWeightDriven ? "text-primary" : "text-slate-600"}`}>
                {breakdown.weightCBM.toFixed(2)} <span className="text-[10px] opacity-60 font-medium">CBM</span>
              </p>
            </div>
            
            <div className={`p-4 rounded-2xl border transition-all duration-500 relative ${!isWeightDriven ? "bg-primary/5 border-primary/20 ring-1 ring-primary/10" : "bg-slate-50 border-border/40"}`}>
              {!isWeightDriven && (
                <div className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-primary text-white flex items-center justify-center shadow-lg animate-in zoom-in duration-300">
                  <TrendingUp className="h-3 w-3" />
                </div>
              )}
              <div className="flex items-center gap-2 mb-2">
                <BoxIcon className={`h-3.5 w-3.5 ${!isWeightDriven ? "text-primary" : "text-slate-400"}`} />
                <span className="label-sm text-[10px]">Actual Volume</span>
              </div>
              <p className={`value-md ${!isWeightDriven ? "text-primary" : "text-slate-600"}`}>
                {values?.volume.toFixed(2)} <span className="text-[10px] opacity-60 font-medium">CBM</span>
              </p>
            </div>
          </div>

          <div className="bg-slate-900 rounded-2xl p-5 text-white shadow-lg relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
              <Calculator className="h-12 w-12" />
            </div>
            <div className="relative z-10 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Chargeable Volume</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-3xl font-black tracking-tight">{breakdown.chargeableCBM.toFixed(2)}</p>
                  <span className="text-xs font-bold text-slate-500">CBM</span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20 group-hover:rotate-12 transition-transform">
                  <Zap className="h-5 w-5 text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* User-Friendly Insights Section */}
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
                    <span>{values?.weight}kg</span>
                    <span className="text-slate-400 font-medium">÷</span>
                    <span>500</span>
                    <ArrowRight className="h-2 w-2 text-slate-400" />
                    <span>{breakdown.weightCBM.toFixed(2)} CBM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Breakdown */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Estimated Costs</span>
            <div className="h-px flex-1 bg-border/40 mx-4" />
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center group py-1">
              <div className="flex items-center gap-3">
                <div className="h-1.5 w-1.5 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
                <span className="text-sm font-bold text-slate-600">Ocean Freight</span>
              </div>
              <span className="font-black text-slate-800">{formatCurrency(breakdown.freightCost)}</span>
            </div>
            
            <div className="flex justify-between items-center group py-1">
              <div className="flex items-center gap-3">
                <div className="h-1.5 w-1.5 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
                <span className="text-sm font-bold text-slate-600">Docs & Handling</span>
              </div>
              <span className="font-black text-slate-800">{formatCurrency(breakdown.documentationFee)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Total Emphasized Footer */}
      <div className="p-8 mt-auto">
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-indigo-600 rounded-3xl blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
          <div className="relative p-7 rounded-[1.5rem] bg-white border border-primary/10 shadow-premium flex flex-col items-center gap-2">
            <div className="flex items-center gap-2 text-primary">
              <ShieldCheck className="h-4 w-4" />
              <span className="text-[11px] font-black uppercase tracking-[0.2em]">Guaranteed Total</span>
            </div>
            <p className="text-5xl font-black text-slate-900 tracking-tighter">
              {formatCurrency(breakdown.totalCost)}
            </p>
            <div className="flex items-center gap-4 mt-2">
              <div className="flex flex-col items-center">
                <span className="text-[9px] font-bold text-slate-400 uppercase">Valid Until</span>
                <span className="text-[10px] font-bold text-slate-600">Oct 28, 2023</span>
              </div>
              <div className="w-px h-6 bg-border/60" />
              <div className="flex flex-col items-center">
                <span className="text-[9px] font-bold text-slate-400 uppercase">Currency</span>
                <span className="text-[10px] font-bold text-slate-600">USD</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-6 flex items-center justify-center gap-2 text-muted-foreground">
          <Info className="h-3 w-3" />
          <p className="text-[9px] font-medium leading-tight">
            Final landed cost is subject to verification of actual cargo dimensions at port.
          </p>
        </div>
      </div>
    </div>
  );
};

export default QuoteBreakdown;