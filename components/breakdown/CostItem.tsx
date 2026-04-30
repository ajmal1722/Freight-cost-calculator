import { Label, Value } from "../ui/Typography";

interface CostItemProps {
  label: string;
  amount: string;
  subLabel?: string;
}

const CostItem = ({ label, amount, subLabel }: CostItemProps) => (
  <div className="flex justify-between items-center py-2">
    <div className="space-y-0.5">
      <Label className="text-slate-500">{label}</Label>
      {subLabel && <p className="text-[9px] text-slate-400 font-medium">{subLabel}</p>}
    </div>
    <Value className="text-slate-900">{amount}</Value>
  </div>
);

export default CostItem;
