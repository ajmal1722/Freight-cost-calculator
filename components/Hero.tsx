import { ReactElement } from "react";

const Hero = (): ReactElement => {
  return (
    <div className="text-center space-y-6">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-wider uppercase">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
        </span>
        Real-time Freight Analytics
      </div>
      <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">Logistics Cost Calculator</h1>
      <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
        Get instant estimates for your international shipments with precision and transparency across global trade lanes.
      </p>
    </div>
  );
};

export default Hero;
