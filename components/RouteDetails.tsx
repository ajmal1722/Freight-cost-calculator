import { ReactElement } from "react";
import { MapPin, Globe, ArrowRight } from "lucide-react";

const RouteDetails = (): ReactElement => {
  return (
    <div className="relative group">
      <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-indigo-600/20 rounded-[2rem] blur-xl opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
      <div className="relative bg-white rounded-xl border border-border/60 p-8 md:p-10 shadow-premium">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">

          {/* Origin */}
          <div className="flex-1 flex flex-col items-center md:items-start space-y-3">
            <div className="label-sm flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              Origin Port
            </div>
            <div className="value-lg">Guangzhou</div>
            <div className="text-sm font-medium text-muted-foreground">CN CAN, China</div>
          </div>

          {/* Connection Line */}
          <div className="flex flex-col items-center justify-center gap-3">
            <div className="h-px w-32 md:w-48 bg-gradient-to-r from-transparent via-border to-transparent relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-10 w-10 rounded-xl bg-white border border-border shadow-soft flex items-center justify-center transition-transform group-hover:rotate-12">
                <ArrowRight className="h-5 w-5 text-primary" />
              </div>
            </div>
            <div className="text-[10px] font-bold text-primary tracking-[0.2em] uppercase">Ocean Freight</div>
          </div>

          {/* Destination */}
          <div className="flex-1 flex flex-col items-center md:items-end space-y-3">
            <div className="label-sm flex items-center gap-2">
              <Globe className="h-3.5 w-3.5 text-indigo-500" />
              Destination Port
            </div>
            <div className="value-lg text-right">Jebel Ali</div>
            <div className="text-sm font-medium text-muted-foreground">AE JEA, UAE</div>
          </div>

        </div>

        {/* Stats Bar */}
        <div className="mt-12 pt-8 border-t border-border/40 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="space-y-2">
            <div className="label-sm">Estimated Transit</div>
            <div className="value-md flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-success"></span>
              22-26 Days
            </div>
          </div>
          <div className="space-y-2">
            <div className="label-sm">Next Sailing</div>
            <div className="value-md">Oct 12, 2023</div>
          </div>
          <div className="space-y-2">
            <div className="label-sm">Carrier</div>
            <div className="value-md text-primary">Maersk Line</div>
          </div>
          <div className="space-y-2">
            <div className="label-sm">Mode</div>
            <div className="value-md bg-muted px-2 py-0.5 rounded text-[11px] inline-block">FCL (40ft)</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RouteDetails;
