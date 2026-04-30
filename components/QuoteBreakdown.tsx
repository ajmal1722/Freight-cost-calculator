"use client";

import { useMemo } from "react";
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
import { Label, Value, Heading } from "./ui/Typography";

interface QuoteBreakdownProps {
  values: QuoteFormValues | null;
}

const QuoteBreakdown = ({ values }: QuoteBreakdownProps) => {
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
    <div className="bg-white rounded-[2rem] border border-border/50 shadow-premium overflow-hidden h-full flex flex-col animate-in fade-in slide-in-from-right-8 duration-700">
      {/* Header */}
      <div className="p-8 pb-6 flex items-center justify-between bg-gradient-to-b from-slate-50/50 to-transparent">
        <div className="space-y-1">
          <Heading className="flex items-center gap-2">
            <Receipt className="h-5 w-5 text-primary" />
            Cost Analysis
          </Heading>
          <Label className="text-[9px]">LGC-REF-{Math.floor(Math.random() * 9000) + 1000}</Label>
        </div>
        <span className="text-[10px]  bg-primary/10 text-primary px-3 py-1 rounded-full uppercase tracking-widest ring-1 ring-primary/20">
          FCL
        </span>
      </div>

      <div className="px-8 flex-1 space-y-8">
        {/* Chargeable Basis Comparison */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Label>Chargeable Basis</Label>
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-slate-100 text-[9px] font-bold text-slate-500">
                <HelpCircle className="h-2.5 w-2.5" />
                Density
              </div>
            </div>
            <div className="h-px flex-1 bg-slate-100 mx-4" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <BasisCard
              isActive={isWeightDriven}
              icon={<Scale className={`h-3.5 w-3.5 ${isWeightDriven ? "text-primary" : "text-slate-400"}`} />}
              label="Weight-Based"
              value={breakdown.weightCBM}
            />
            <BasisCard
              isActive={!isWeightDriven}
              icon={<BoxIcon className={`h-3.5 w-3.5 ${!isWeightDriven ? "text-primary" : "text-slate-400"}`} />}
              label="Actual Volume"
              value={values?.volume || 0}
            />
          </div>

          <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform">
              <Calculator className="h-16 w-16" />
            </div>
            <div className="relative z-10 flex items-center justify-between">
              <div>
                <Label className="text-slate-400 mb-1 block">Chargeable Volume</Label>
                <div className="flex items-baseline gap-2">
                  <p className="text-4xl  tracking-tighter">{breakdown.chargeableCBM.toFixed(2)}</p>
                  <span className="text-xs font-bold text-slate-500">CBM</span>
                </div>
              </div>
              <div className="h-12 w-12 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/40">
                <Zap className="h-6 w-6 text-white" />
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
          <SectionHeader label="Estimated Line Items" />
          <div className="space-y-3">
            <CostItem label="Ocean Freight" amount={formatCurrency(breakdown.freightCost)} />
            <CostItem label="Documentation & Port Fees" amount={formatCurrency(breakdown.documentationFee)} />
          </div>
        </div>
      </div>

      {/* Total Emphasized Footer */}
      <div className="p-8 mt-auto">
        <TotalFooter amount={formatCurrency(breakdown.totalCost)} />
        <div className="mt-6 flex items-center justify-center gap-2 text-slate-400">
          <Info className="h-3 w-3" />
          <p className="text-[9px] font-medium leading-tight">
            Final landed cost is subject to verification of actual cargo dimensions at port.
          </p>
        </div>
      </div>
    </div>
  );
};

/* Internal Sub-components */

const EmptyState = () => (
  <div className="rounded-[2rem] border-2 border-dashed border-slate-200 p-12 flex flex-col items-center justify-center gap-6 text-slate-400 bg-slate-50/50 h-full group transition-all duration-500">
    <div className="relative h-20 w-20 rounded-3xl bg-white border border-slate-100 shadow-soft flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
      <Calculator className="h-10 w-10 opacity-20" />
    </div>
    <div className="text-center space-y-2">
      <Heading className="text-slate-700">Awaiting Data</Heading>
      <p className="text-xs max-w-[220px] leading-relaxed font-medium">
        Enter cargo weight and volume to generate your live cost analysis.
      </p>
    </div>
  </div>
);

const BasisCard = ({ isActive, icon, label, value }: { isActive: boolean; icon: any; label: string; value: number }) => (
  <div className={`p-4 rounded-2xl border transition-all duration-500 relative ${isActive ? "bg-primary/5 border-primary/20 ring-1 ring-primary/10" : "bg-white border-slate-100"}`}>
    {isActive && (
      <div className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-primary text-white flex items-center justify-center shadow-lg animate-in zoom-in duration-300">
        <TrendingUp className="h-3 w-3" />
      </div>
    )}
    <div className="flex items-center gap-2 mb-2">
      {icon}
      <Label className="text-[9px]">{label}</Label>
    </div>
    <p className={`text-lg  tracking-tight ${isActive ? "text-primary" : "text-slate-600"}`}>
      {value.toFixed(2)} <span className="text-[10px] opacity-40 font-bold uppercase tracking-widest ml-1">CBM</span>
    </p>
  </div>
);

const SectionHeader = ({ label }: { label: string }) => (
  <div className="flex items-center justify-between">
    <Label>{label}</Label>
    <div className="h-px flex-1 bg-slate-100 mx-4" />
  </div>
);

const CostItem = ({ label, amount }: { label: string; amount: string }) => (
  <div className="flex justify-between items-center group py-1.5 px-2 rounded-xl hover:bg-slate-50 transition-colors">
    <div className="flex items-center gap-3">
      <div className="h-1.5 w-1.5 rounded-full bg-slate-200 group-hover:bg-primary transition-colors" />
      <span className="text-sm font-bold text-slate-600">{label}</span>
    </div>
    <Value>{amount}</Value>
  </div>
);

const TotalFooter = ({ amount }: { amount: string }) => (
  <div className="relative group">
    <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-indigo-600/20 rounded-[2rem] blur opacity-0 group-hover:opacity-100 transition duration-1000"></div>
    <div className="relative p-8 rounded-[1.5rem] bg-white border border-slate-100 shadow-premium flex flex-col items-center gap-2 overflow-hidden">
      {/* Decorative Shimmer */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-primary/[0.02] to-transparent animate-shimmer" />

      <div className="flex items-center gap-2 text-primary  uppercase tracking-[0.3em] text-[10px]">
        <ShieldCheck className="h-4 w-4" />
        Guaranteed Total
      </div>
      <p className="text-5xl  text-slate-900 tracking-tighter z-10">{amount}</p>
      <div className="flex items-center gap-4 mt-3 pt-4 border-t border-slate-50 w-full justify-center">
        <div className="flex flex-col items-center">
          <Label className="text-[8px] mb-0.5">Valid Until</Label>
          <Value className="text-[10px]">Oct 28, 2023</Value>
        </div>
        <div className="w-px h-6 bg-slate-100" />
        <div className="flex flex-col items-center">
          <Label className="text-[8px] mb-0.5">Currency</Label>
          <Value className="text-[10px]">USD</Value>
        </div>
      </div>
    </div>
  </div>
);

export default QuoteBreakdown;