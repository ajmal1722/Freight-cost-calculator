import { forwardRef, InputHTMLAttributes, ReactNode, ReactElement } from "react";
import { AlertCircle } from "lucide-react";

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  leftIcon?: ReactNode;
  helperText?: string;
}

const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  ({ label, error, leftIcon, helperText, id, className = "", ...props }, ref): ReactElement => {
    return (
      <div className="space-y-2 w-full">
        <label htmlFor={id} className="label-sm block">
          {label}
        </label>
        <div className="relative group">
          {leftIcon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            id={id}
            className={`w-full bg-slate-50 border ${error ? "border-error focus:ring-error/20" : "border-border/60 focus:border-primary focus:ring-primary/20"
              } rounded-xl py-3 ${leftIcon ? "pl-10" : "pl-4"} pr-4 text-sm font-semibold focus:outline-none focus:ring-2 transition-all ${className}`}
            onWheel={(e) => e.currentTarget.blur()}
            {...props}
          />
        </div>
        {error ? (
          <p className="text-[11px] font-bold text-error flex items-center gap-1 animate-in fade-in slide-in-from-top-1">
            <AlertCircle className="h-3 w-3" />
            {error}
          </p>
        ) : helperText ? (
          <p className="text-[11px] text-muted-foreground">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

InputField.displayName = "InputField";

export default InputField;
