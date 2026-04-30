import * as z from "zod";

export const quoteSchema = z.object({
  weight: z.coerce
    .number({ error: "Weight must be a number" })
    .positive("Weight must be greater than zero")
    .min(0.1, "Minimum weight is 0.1 kg"),
  volume: z.coerce
    .number({ error: "Volume must be a number" })
    .positive("Volume must be greater than zero")
    .min(0.01, "Minimum volume is 0.01 CBM"),
  includeLocalDocs: z.boolean().optional().default(false),
});

export type QuoteFormValues = z.infer<typeof quoteSchema>;
