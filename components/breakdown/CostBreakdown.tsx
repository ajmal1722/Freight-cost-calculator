import { Label } from "../ui/Typography";
import CostItem from "./CostItem";
import { formatCurrency } from "@/lib/utils";
import { ShieldCheck } from "lucide-react";

interface CostBreakdownProps {
  freightCost: number;
  documentationFee: number;
}

const CostBreakdown = ({ freightCost, documentationFee }: CostBreakdownProps) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-slate-900 text-white shadow-md">
          <ShieldCheck className="h-3.5 w-3.5 text-primary" />
          <Label className="text-white text-[9px] tracking-[0.2em]">Verified Fees</Label>
        </div>
        <div className="h-px flex-1 bg-gradient-to-r from-slate-200 to-transparent" />
      </div>
      
      <div className="grid grid-cols-1 gap-2">
        <div className="group transition-all duration-300">
          <CostItem 
            label="Freight Operations" 
            amount={formatCurrency(freightCost)} 
            subLabel="Ocean transport base rate"
          />
        </div>
        <div className="group transition-all duration-300">
          <CostItem 
            label="Carrier Documentation" 
            amount={formatCurrency(documentationFee)} 
            subLabel={documentationFee > 0 ? "Port handling & BL fees included" : "Standard compliance fee"}
          />
        </div>
      </div>
    </div>
  );
};

export default CostBreakdown;
