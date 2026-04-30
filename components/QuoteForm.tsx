"use client";

import React from "react";
import { useForm, Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Weight, Box, FileText, Check, AlertCircle } from "lucide-react";
import { quoteSchema, QuoteFormValues } from "@/types/quote";

const QuoteForm = (): React.ReactElement => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema) as Resolver<QuoteFormValues>,
    defaultValues: {
      weight: 0,
      volume: 0,
      includeLocalDocs: false,
    },
  });

  const includeLocalDocs: boolean = watch("includeLocalDocs");

  const onSubmit = async (data: QuoteFormValues): Promise<void> => {
    // Simulate API call
    console.log("Form Data:", data);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    alert("Quote calculation started!");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white rounded-xl border border-border/60 p-8 shadow-premium space-y-8 h-full flex flex-col justify-between"
    >
      <div className="space-y-8">
        <h3 className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Weight className="h-4 w-4" />
          </span>
          Cargo Details
        </h3>

        {/* Inputs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Gross Weight */}
          <div className="space-y-2">
            <label htmlFor="weight" className="label-sm block">
              Gross Weight (kg)
            </label>
            <div className="relative group">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                <Weight className="h-4 w-4" />
              </div>
              <input
                {...register("weight", { valueAsNumber: true })}
                id="weight"
                type="number"
                step="0.1"
                placeholder="500.0"
                className={`w-full bg-slate-50 border ${
                  errors.weight ? "border-error" : "border-border/60"
                } rounded-xl py-3 pl-10 pr-4 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all`}
              />
            </div>
            {errors.weight && (
              <p className="text-[11px] font-bold text-error flex items-center gap-1 animate-in fade-in slide-in-from-top-1">
                <AlertCircle className="h-3 w-3" />
                {errors.weight.message}
              </p>
            )}
          </div>

          {/* Volume */}
          <div className="space-y-2">
            <label htmlFor="volume" className="label-sm block">
              Volume (CBM)
            </label>
            <div className="relative group">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                <Box className="h-4 w-4" />
              </div>
              <input
                {...register("volume", { valueAsNumber: true })}
                id="volume"
                type="number"
                step="0.01"
                placeholder="2.5"
                className={`w-full bg-slate-50 border ${
                  errors.volume ? "border-error" : "border-border/60"
                } rounded-xl py-3 pl-10 pr-4 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all`}
              />
            </div>
            {errors.volume && (
              <p className="text-[11px] font-bold text-error flex items-center gap-1 animate-in fade-in slide-in-from-top-1">
                <AlertCircle className="h-3 w-3" />
                {errors.volume.message}
              </p>
            )}
          </div>
        </div>

        {/* Toggle Switch */}
        <div className="pt-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-border/40 hover:border-border transition-colors">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-white border border-border shadow-soft flex items-center justify-center text-slate-600">
                <FileText className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">Local Documentation</p>
                <p className="text-[11px] text-muted-foreground">Add destination port handling fees</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setValue("includeLocalDocs", !includeLocalDocs)}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
                includeLocalDocs ? "bg-primary" : "bg-slate-200"
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                  includeLocalDocs ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>
          <input type="checkbox" {...register("includeLocalDocs")} className="hidden" />
        </div>
      </div>

      {/* Submit Button */}
      <div className="pt-8">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-premium hover:bg-primary/90 hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : (
            <>
              Calculate Quotation
              <Check className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default QuoteForm;
