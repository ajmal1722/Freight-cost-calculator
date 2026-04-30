import Header from "@/components/Header";
import Hero from "@/components/Hero";
import RouteDetails from "@/components/RouteDetails";
import FreightCalculator from "@/components/FreightCalculator";
import Footer from "@/components/Footer";

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen selection:bg-primary/10">
      <Header />

      <main className="flex-1 flex flex-col items-center p-4 md:p-8 lg:p-12 relative overflow-hidden">
        {/* Background Decorative Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/[0.03] rounded-full blur-[120px]" />
          <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-indigo-500/[0.03] rounded-full blur-[100px]" />
        </div>

        <div className="w-full max-w-7xl mx-auto space-y-16 animate-in fade-in slide-in-from-bottom-8 duration-1000">

          {/* Header Section: Hero + Route Context */}
          <div className="space-y-12">
            <Hero />
            <RouteDetails />
          </div>

          {/* Section Separator */}
          <div className="flex items-center justify-center gap-4 py-4">
            <div className="h-[1px] flex-1 max-w-[200px] bg-gradient-to-r from-transparent to-slate-200" />
            <div className="text-[10px] text-slate-400 uppercase tracking-[0.3em]">Calculator</div>
            <div className="h-[1px] flex-1 max-w-[200px] bg-gradient-to-l from-transparent to-slate-200" />
          </div>

          {/* Core Calculator Logic */}
          <FreightCalculator />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Home;