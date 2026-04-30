"use client";

import { useState, ReactElement } from "react";
import QuoteForm from "./QuoteForm";
import QuoteBreakdown from "./QuoteBreakdown";
import { QuoteFormValues } from "@/types/quote";

const CalculatorContainer = (): ReactElement => {
  const [activeQuote, setActiveQuote] = useState<QuoteFormValues | null>(null);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      <div className="lg:col-span-7">
        <QuoteForm onUpdate={setActiveQuote} />
      </div>
      <div className="lg:col-span-5">
        <QuoteBreakdown values={activeQuote} />
      </div>
    </div>
  );
};

export default CalculatorContainer;
