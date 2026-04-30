"use client";

import { useEffect, ReactElement } from "react";
import { useForm, Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Weight, Box, FileText, Check } from "lucide-react";
import { quoteSchema, QuoteFormValues } from "@/types/quote";
import Button from "@/components/ui/Button";
import InputField from "@/components/ui/InputField";
import ToggleSwitch from "@/components/ui/ToggleSwitch";

interface QuoteFormProps {
  onUpdate: (values: QuoteFormValues) => void;
}

const QuoteForm = ({ onUpdate }: QuoteFormProps): ReactElement => {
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

  const weight = watch("weight");
  const volume = watch("volume");
  const includeLocalDocs = watch("includeLocalDocs");

  // Trigger update whenever values change
  useEffect(() => {
    onUpdate({ weight, volume, includeLocalDocs });
  }, [weight, volume, includeLocalDocs, onUpdate]);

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
          <InputField
            {...register("weight", { valueAsNumber: true })}
            id="weight"
            label="Gross Weight (kg)"
            placeholder="500.0"
            type="number"
            step="0.1"
            leftIcon={<Weight className="h-4 w-4" />}
            error={errors.weight?.message}
          />

          <InputField
            {...register("volume", { valueAsNumber: true })}
            id="volume"
            label="Volume (CBM)"
            placeholder="2.5"
            type="number"
            step="0.01"
            leftIcon={<Box className="h-4 w-4" />}
            error={errors.volume?.message}
          />
        </div>

        {/* Toggle Switch */}
        <div className="pt-4">
          <ToggleSwitch
            id="includeLocalDocs"
            label="Local Documentation"
            description="Add destination port handling fees"
            checked={includeLocalDocs}
            onChange={(checked) => setValue("includeLocalDocs", checked)}
            icon={<FileText className="h-4 w-4" />}
          />
        </div>
      </div>

      {/* Submit Button */}
      <div className="pt-8">
        <Button
          type="submit"
          isLoading={isSubmitting}
          className="w-full"
          rightIcon={<Check className="h-4 w-4" />}
        >
          Calculate Quotation
        </Button>
      </div>
    </form>
  );
};

export default QuoteForm;
