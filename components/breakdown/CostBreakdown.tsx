import { Label } from "../ui/Typography";
import CostItem from "./CostItem";
import { formatCurrency } from "@/lib/utils";

interface CostBreakdownProps {
  freightCost: number;
  documentationFee: number;
}

const CostBreakdown = ({ freightCost, documentationFee }: CostBreakdownProps) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-600">
          <Label className="text-[9px] tracking-[0.2em] font-bold">Quoted Fees</Label>
        </div>
        <div className="h-px flex-1 bg-slate-100" />
      </div>
      
      <div className="grid grid-cols-1 gap-1">
        <CostItem 
          label="Ocean Freight" 
          amount={formatCurrency(freightCost)} 
          subLabel="International sea transport"
        />
        <CostItem 
          label="Documentation" 
          amount={formatCurrency(documentationFee)} 
          subLabel={documentationFee > 0 ? "Port and BL handling included" : "Standard documentation"}
        />
      </div>
    </div>
  );
};

export default CostBreakdown;
