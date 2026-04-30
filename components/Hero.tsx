const Hero = () => {
  return (
    <div className="text-center space-y-8 py-4">
      {/* Refined Badge */}
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-100 text-primary text-[10px] tracking-widest uppercase shadow-sm">
        <span className="relative flex h-1.5 w-1.5">
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary"></span>
        </span>
        Instant Freight Cost Estimation
      </div>

      {/* Typography Hierarchy */}
      <div className="space-y-4">
        <h1 className="text-5xl md:text-6xl text-slate-900 tracking-tighter leading-[0.9]">
          Precision <span className="text-primary">Freight</span> <br className="hidden md:block" /> Analytics
        </h1>
        <p className="text-base md:text-lg text-slate-500 max-w-xl mx-auto leading-relaxed font-medium">
          Enterprise-grade costing for international logistics. <br className="hidden sm:block" />
          Get accurate quotes with transparent breakdown in seconds.
        </p>
      </div>
    </div>
  );
};

export default Hero;
