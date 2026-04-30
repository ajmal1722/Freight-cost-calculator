import { Calculator } from "lucide-react";
import { Heading } from "../ui/Typography";

const EmptyState = () => (
  <div className="flex flex-col items-center justify-center p-12 text-center space-y-6 border border-slate-100 rounded-[2.5rem] bg-slate-50/30 h-full animate-in fade-in duration-700 group">
    <div className="relative h-16 w-16 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
      <Calculator className="h-8 w-8 text-slate-300" />
    </div>

    <div className="space-y-2">
      <Heading className="text-slate-700">Awaiting Calculation</Heading>
      <p className="text-sm text-slate-500 max-w-[240px] leading-relaxed font-medium">
        Enter your cargo weight and volume in the form to generate a detailed cost breakdown.
      </p>
    </div>

    <div className="flex gap-1 pt-2">
      {[1, 2, 3].map((i) => (
        <div key={i} className="h-1 w-6 rounded-full bg-slate-200" />
      ))}
    </div>
  </div>
);

export default EmptyState;
