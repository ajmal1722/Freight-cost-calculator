import { Calculator } from "lucide-react";
import { Heading } from "../ui/Typography";

const EmptyState = () => (
  <div className="flex flex-col items-center justify-center p-12 text-center space-y-8 border border-slate-100 rounded-[2.5rem] bg-white shadow-soft h-full animate-in fade-in zoom-in-95 duration-700 relative overflow-hidden group">
    {/* Decorative background element */}
    <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors duration-1000" />
    
    <div className="relative">
      <div className="absolute -inset-4 bg-primary/10 rounded-full blur-xl group-hover:bg-primary/20 transition-all duration-700 scale-0 group-hover:scale-100" />
      <div className="relative h-20 w-20 rounded-3xl bg-white border border-slate-100 shadow-premium flex items-center justify-center group-hover:-translate-y-2 transition-transform duration-500">
        <Calculator className="h-10 w-10 text-primary opacity-40 group-hover:opacity-100 transition-all" />
      </div>
    </div>

    <div className="space-y-3 relative">
      <Heading className="text-slate-800 text-xl font-black tracking-tight">Ready to Analyze</Heading>
      <p className="text-sm text-slate-500 max-w-[260px] leading-relaxed font-medium">
        Enter your shipment details and witness the <span className="text-primary font-bold">LogiCalc</span> engine in action.
      </p>
    </div>

    <div className="flex gap-1.5 pt-4">
      {[1, 2, 3].map((i) => (
        <div key={i} className={`h-1 w-8 rounded-full bg-slate-100 group-hover:bg-primary/20 transition-colors duration-500`} style={{ transitionDelay: `${i * 100}ms` }} />
      ))}
    </div>
  </div>
);

export default EmptyState;
