import { MapPin, Globe, ArrowRight } from "lucide-react";

interface PortInfo {
  name: string;
  code: string;
  country: string;
}

interface RouteDetailsProps {
  origin?: PortInfo;
  destination?: PortInfo;
}

const DEFAULT_ORIGIN: PortInfo = {
  name: "Guangzhou",
  code: "CN CAN",
  country: "China",
};

const DEFAULT_DESTINATION: PortInfo = {
  name: "Jebel Ali",
  code: "AE JEA",
  country: "UAE",
};

const RouteDetails = ({
  origin = DEFAULT_ORIGIN,
  destination = DEFAULT_DESTINATION
}: RouteDetailsProps) => {
  return (
    <div className="relative group w-full max-w-4xl mx-auto">
      {/* Subtle Glow Effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-primary/10 to-indigo-600/10 rounded-[2rem] blur-lg opacity-15 transition duration-1000" />

      <div className="relative bg-white rounded-2xl border border-border/50 p-6 md:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">

          {/* Origin */}
          <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left space-y-2">
            <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              <MapPin className="h-3 w-3 text-primary" aria-hidden="true" />
              <span>Origin</span>
            </div>
            <div className="space-y-0.5">
              <h4 className="text-2xl text-slate-900 tracking-tight">{origin.name}</h4>
              <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">
                <span className="sr-only">Port Code: </span>{origin.code} • {origin.country}
              </p>
            </div>
          </div>

          {/* Connection Divider */}
          <div className="flex flex-col items-center justify-center gap-3">
            <div className="flex items-center gap-3">
              <div className="h-[1px] w-12 md:w-20 bg-gradient-to-r from-transparent to-slate-200" />
              <div className="h-9 w-9 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shadow-sm">
                <ArrowRight className="h-4 w-4 text-primary" aria-hidden="true" />
              </div>
              <div className="h-[1px] w-12 md:w-20 bg-gradient-to-l from-transparent to-slate-200" />
            </div>
            <span className="text-[9px] text-primary tracking-[0.2em] uppercase">Ocean Freight</span>
          </div>

          {/* Destination */}
          <div className="flex-1 flex flex-col items-center md:items-end text-center md:text-right space-y-2">
            <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              <Globe className="h-3 w-3 text-indigo-500" aria-hidden="true" />
              <span>Destination</span>
            </div>
            <div className="space-y-0.5">
              <h4 className="text-2xl text-slate-900 tracking-tight">{destination.name}</h4>
              <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">
                <span className="sr-only">Port Code: </span>{destination.code} • {destination.country}
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default RouteDetails;
