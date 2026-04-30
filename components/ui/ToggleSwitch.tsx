import { ReactNode, ReactElement } from "react";

interface ToggleSwitchProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  icon?: ReactNode;
  id?: string;
}

const ToggleSwitch = ({
  label,
  description,
  checked,
  onChange,
  icon,
  id,
}: ToggleSwitchProps): ReactElement => {
  return (
    <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-border/40 hover:border-border transition-colors">
      <div className="flex items-center gap-3">
        {icon && (
          <div className="h-9 w-9 rounded-lg bg-white border border-border shadow-soft flex items-center justify-center text-slate-600 shrink-0">
            {icon}
          </div>
        )}
        <div>
          <p className="text-sm font-bold text-slate-800">{label}</p>
          {description && <p className="text-[11px] text-muted-foreground">{description}</p>}
        </div>
      </div>
      <button
        type="button"
        id={id}
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
          checked ? "bg-primary" : "bg-slate-200"
        }`}
      >
        <span
          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
            checked ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
};

export default ToggleSwitch;
