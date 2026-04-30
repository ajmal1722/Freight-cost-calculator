import { ReactNode } from "react";

export const Label = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <span className={`text-[10px] font-bold text-slate-400 uppercase tracking-widest ${className}`}>
    {children}
  </span>
);

export const Value = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <span className={`text-sm font-bold text-slate-700 ${className}`}>
    {children}
  </span>
);

export const Heading = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <h3 className={`text-lg text-slate-900 tracking-tight ${className}`}>
    {children}
  </h3>
);
