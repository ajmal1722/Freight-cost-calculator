"use client";

import { useState } from "react";
import QuoteForm from "./QuoteForm";
import FreightCostBreakdown from "./FreightCostBreakdown";
import { QuoteFormValues } from "@/types/quote";

const FreightCalculator = () => {
  const [activeQuote, setActiveQuote] = useState<QuoteFormValues | null>(null);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch max-w-7xl mx-auto w-full">
      {/* Form Section */}
      <section className="lg:col-span-7" aria-label="Freight details input">
        <QuoteForm onUpdate={setActiveQuote} />
      </section>

      {/* Results Section */}
      <section className="lg:col-span-5" aria-label="Cost breakdown result">
        <FreightCostBreakdown values={activeQuote} />
      </section>
    </div>
  );
};

export default FreightCalculator;
