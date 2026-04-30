"use client";

import { useForm, Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Weight, Box, FileText, Check } from "lucide-react";
import { quoteSchema, QuoteFormValues } from "@/types/quote";
import Button from "@/components/ui/Button";
import InputField from "@/components/ui/InputField";
import ToggleSwitch from "@/components/ui/ToggleSwitch";
import { Heading } from "./ui/Typography";

interface QuoteFormProps {
  onUpdate: (values: QuoteFormValues) => void;
}

const QuoteForm = ({ onUpdate }: QuoteFormProps) => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema) as Resolver<QuoteFormValues>,
    defaultValues: {
      weight: undefined,
      volume: undefined,
      includeLocalDocs: false,
    },
  });

  const includeLocalDocs = watch("includeLocalDocs");

  const onSubmit = async (data: QuoteFormValues) => {
    // Simulate API call processing
    await new Promise((resolve) => setTimeout(resolve, 800));
    onUpdate(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white rounded-[2rem] border border-border/50 p-8 md:p-10 shadow-premium space-y-10 h-full flex flex-col justify-between"
    >
      <div className="space-y-10">
        <Heading className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary shadow-sm">
            <Weight className="h-5 w-5" />
          </span>
          Cargo Specifications
        </Heading>

        {/* Inputs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <InputField
            {...register("weight", { valueAsNumber: true })}
            id="weight"
            label="Gross Weight"
            placeholder="e.g. 1250.0"
            helperText="Weight in kilograms"
            type="number"
            step="0.1"
            leftIcon={<Weight className="h-4 w-4" />}
            error={errors.weight?.message}
          />

          <InputField
            {...register("volume", { valueAsNumber: true })}
            id="volume"
            label="Total Volume"
            placeholder="e.g. 4.2"
            helperText="Volume in CBM"
            type="number"
            step="0.01"
            leftIcon={<Box className="h-4 w-4" />}
            error={errors.volume?.message}
          />
        </div>

        {/* Toggle Switch */}
        <div className="pt-2">
          <ToggleSwitch
            id="includeLocalDocs"
            label="Local Documentation Fee"
            description="Include destination port handling and clearance fees"
            checked={includeLocalDocs}
            onChange={(checked) => setValue("includeLocalDocs", checked)}
            icon={<FileText className="h-4 w-4" />}
          />
        </div>
      </div>

      {/* Submit Button */}
      <div className="pt-10">
        <Button
          type="submit"
          isLoading={isSubmitting}
          className="w-full py-4 text-base tracking-tight shadow-xl shadow-primary/20"
          rightIcon={<Check className="h-5 w-5" />}
        >
          Generate Cost Breakdown
        </Button>
      </div>
    </form>
  );
};

export default QuoteForm;
