import { QuoteFormValues } from "@/types/quote";

export interface QuoteBreakdown {
  weightCBM: number;
  chargeableCBM: number;
  freightCost: number;
  documentationFee: number;
  totalCost: number;
}

const FREIGHT_RATE_PER_CBM = 265;
const WEIGHT_TO_CBM_FACTOR = 500;
const FIXED_DOC_FEE = 150;

/**
 * Calculates the freight cost breakdown based on cargo details.
 */
export const calculateFreightQuote = (values: QuoteFormValues): QuoteBreakdown => {
  const { weight, volume, includeLocalDocs } = values;

  // 1. Calculate weight-based CBM (Volumetric equivalent)
  const weightCBM = weight / WEIGHT_TO_CBM_FACTOR;

  // 2. Determine chargeable volume (Pivot between weight and actual volume)
  const chargeableCBM = Math.max(weightCBM, volume);

  // 3. Calculate base freight cost
  const freightCost = chargeableCBM * FREIGHT_RATE_PER_CBM;

  // 4. Determine optional fees
  const documentationFee = includeLocalDocs ? FIXED_DOC_FEE : 0;

  // 5. Compute final total
  const totalCost = freightCost + documentationFee;

  return {
    weightCBM,
    chargeableCBM,
    freightCost,
    documentationFee,
    totalCost,
  };
};
