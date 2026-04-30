"use client";

import { useMemo, ReactElement } from "react";
import { QuoteFormValues } from "@/types/quote";
import { calculateFreightQuote } from "@/lib/calculator";
import { 
  Calculator, 
  Receipt, 
  Zap,
  TrendingUp,
  Scale,
  Box as BoxIcon,
  HelpCircle,
  ShieldCheck,
  Info
} from "lucide-react";
import CargoInsight from "./CargoInsight";

interface QuoteBreakdownProps {
  values: QuoteFormValues | null;
}

const QuoteBreakdown = ({ values }: QuoteBreakdownProps): ReactElement => {
  const breakdown = useMemo(() => {
    if (!values || (!values.weight && !values.volume)) return null;
    return calculateFreightQuote(values);
  }, [values]);

  if (!breakdown) {
    return <EmptyState />;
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
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
            Quote Ref: LGC-{Math.floor(Math.random() * 9000) + 1000}
          </p>
        </div>
        <span className="text-[10px] font-black bg-primary/10 text-primary px-2.5 py-1 rounded-full uppercase tracking-tighter ring-1 ring-primary/20">
          FCL Shipment
        </span>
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
            <BasisCard 
              isActive={isWeightDriven} 
              icon={<Scale className={`h-3.5 w-3.5 ${isWeightDriven ? "text-primary" : "text-slate-400"}`} />}
              label="Weight Conversion"
              value={breakdown.weightCBM}
            />
            <BasisCard 
              isActive={!isWeightDriven} 
              icon={<BoxIcon className={`h-3.5 w-3.5 ${!isWeightDriven ? "text-primary" : "text-slate-400"}`} />}
              label="Actual Volume"
              value={values?.volume || 0}
            />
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
              <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20 group-hover:rotate-12 transition-transform">
                <Zap className="h-5 w-5 text-white" />
              </div>
            </div>
          </div>

          <CargoInsight 
            isWeightDriven={isWeightDriven}
            weight={values?.weight || 0}
            weightCBM={breakdown.weightCBM}
          />
        </div>

        {/* Detailed Breakdown */}
        <div className="space-y-4">
          <SectionHeader label="Estimated Costs" />
          <div className="space-y-3">
            <CostItem label="Ocean Freight" amount={formatCurrency(breakdown.freightCost)} />
            <CostItem label="Docs & Handling" amount={formatCurrency(breakdown.documentationFee)} />
          </div>
        </div>
      </div>

      {/* Total Emphasized Footer */}
      <div className="p-8 mt-auto">
        <TotalFooter amount={formatCurrency(breakdown.totalCost)} />
        <p className="mt-6 flex items-center justify-center gap-2 text-[9px] font-medium text-muted-foreground">
          <Info className="h-3 w-3" />
          Final landed cost is subject to verification of actual cargo dimensions at port.
        </p>
      </div>
    </div>
  );
};

/* Internal Sub-components for better modularity and readability */

const EmptyState = (): ReactElement => (
  <div className="rounded-[2rem] border-2 border-dashed border-border/40 p-12 flex flex-col items-center justify-center gap-6 text-muted-foreground bg-slate-50/50 h-full group hover:border-primary/30 transition-all duration-500">
    <div className="relative h-16 w-16 rounded-2xl bg-white border border-border shadow-soft flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
      <Calculator className="h-8 w-8 text-primary/40 group-hover:text-primary transition-colors" />
    </div>
    <div className="text-center space-y-2">
      <p className="text-sm font-bold text-slate-700">Ready to calculate</p>
      <p className="text-xs max-w-[220px] leading-relaxed">
        Enter your cargo weight and volume to generate a detailed cost breakdown.
      </p>
    </div>
  </div>
);

const BasisCard = ({ isActive, icon, label, value }: { isActive: boolean; icon: ReactElement; label: string; value: number }): ReactElement => (
  <div className={`p-4 rounded-2xl border transition-all duration-500 relative ${isActive ? "bg-primary/5 border-primary/20 ring-1 ring-primary/10" : "bg-slate-50 border-border/40"}`}>
    {isActive && (
      <div className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-primary text-white flex items-center justify-center shadow-lg animate-in zoom-in duration-300">
        <TrendingUp className="h-3 w-3" />
      </div>
    )}
    <div className="flex items-center gap-2 mb-2">
      {icon}
      <span className="label-sm text-[10px]">{label}</span>
    </div>
    <p className={`value-md ${isActive ? "text-primary" : "text-slate-600"}`}>
      {value.toFixed(2)} <span className="text-[10px] opacity-60 font-medium">CBM</span>
    </p>
  </div>
);

const SectionHeader = ({ label }: { label: string }): ReactElement => (
  <div className="flex items-center justify-between">
    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">{label}</span>
    <div className="h-px flex-1 bg-border/40 mx-4" />
  </div>
);

const CostItem = ({ label, amount }: { label: string; amount: string }): ReactElement => (
  <div className="flex justify-between items-center group py-1">
    <div className="flex items-center gap-3">
      <div className="h-1.5 w-1.5 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
      <span className="text-sm font-bold text-slate-600">{label}</span>
    </div>
    <span className="font-black text-slate-800">{amount}</span>
  </div>
);

const TotalFooter = ({ amount }: { amount: string }): ReactElement => (
  <div className="relative group">
    <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-indigo-600 rounded-3xl blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
    <div className="relative p-7 rounded-[1.5rem] bg-white border border-primary/10 shadow-premium flex flex-col items-center gap-2">
      <div className="flex items-center gap-2 text-primary font-black uppercase tracking-[0.2em] text-[11px]">
        <ShieldCheck className="h-4 w-4" />
        Guaranteed Total
      </div>
      <p className="text-5xl font-black text-slate-900 tracking-tighter">{amount}</p>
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
);

export default QuoteBreakdown;