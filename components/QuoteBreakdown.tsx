"use client";

import { useMemo, ReactElement } from "react";
import { QuoteFormValues } from "@/types/quote";
import { calculateFreightQuote } from "@/lib/calculator";
import { Info, Calculator, Receipt, ArrowRight, ShieldCheck, Scale, Box as BoxIcon } from "lucide-react";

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

  const isWeightDriven = breakdown.weightCBM > values!.volume;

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

      <div className="px-8 flex-1 space-y-8">
        {/* Chargeable Basis Comparison */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Volume Conversion</span>
            <div className="h-px flex-1 bg-border/40 mx-4" />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className={`p-4 rounded-2xl border transition-all duration-500 ${isWeightDriven ? "bg-primary/5 border-primary/20 ring-1 ring-primary/10" : "bg-slate-50 border-border/40"}`}>
              <div className="flex items-center gap-2 mb-2">
                <Scale className={`h-3.5 w-3.5 ${isWeightDriven ? "text-primary" : "text-slate-400"}`} />
                <span className="label-sm text-[10px]">Weight Basis</span>
              </div>
              <p className={`value-md ${isWeightDriven ? "text-primary" : "text-slate-600"}`}>
                {breakdown.weightCBM.toFixed(2)} <span className="text-[10px] opacity-60">CBM</span>
              </p>
            </div>
            
            <div className={`p-4 rounded-2xl border transition-all duration-500 ${!isWeightDriven ? "bg-primary/5 border-primary/20 ring-1 ring-primary/10" : "bg-slate-50 border-border/40"}`}>
              <div className="flex items-center gap-2 mb-2">
                <BoxIcon className={`h-3.5 w-3.5 ${!isWeightDriven ? "text-primary" : "text-slate-400"}`} />
                <span className="label-sm text-[10px]">Actual Volume</span>
              </div>
              <p className={`value-md ${!isWeightDriven ? "text-primary" : "text-slate-600"}`}>
                {values?.volume.toFixed(2)} <span className="text-[10px] opacity-60">CBM</span>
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
                <p className="text-2xl font-black tracking-tight">{breakdown.chargeableCBM.toFixed(2)} CBM</p>
              </div>
              <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                <ArrowRight className="h-5 w-5 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Breakdown */}
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Estimated Costs</span>
            <div className="h-px flex-1 bg-border/40 mx-4" />
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center group">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
                <span className="text-sm font-medium text-slate-600">Standard Ocean Freight</span>
              </div>
              <span className="font-bold text-slate-800">{formatCurrency(breakdown.freightCost)}</span>
            </div>
            
            <div className="flex justify-between items-center group">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
                <span className="text-sm font-medium text-slate-600">Documentation & Handling</span>
              </div>
              <span className="font-bold text-slate-800">{formatCurrency(breakdown.documentationFee)}</span>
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
            Pricing is based on current carrier indexes and may vary based on actual cargo readiness.
          </p>
        </div>
      </div>
    </div>
  );
};

export default QuoteBreakdown;
