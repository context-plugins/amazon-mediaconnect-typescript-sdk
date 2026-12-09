import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The updated tier level for the router output. The tier sets the maximum bitrate, in Mbps, for the
 * router output. Valid values include the following: OUTPUT_20 – 20 Mbps OUTPUT_50 – 50 Mbps
 * OUTPUT_100 – 100 Mbps OUTPUT_250 – 250 Mbps OUTPUT_500 – 500 Mbps The 250 Mbps and 500 Mbps tiers
 * are high-bitrate tiers that support TR-07 (JPEG XS) workflows.
 */
export const TierV1RouterOutputRequest = {
  Output100: "OUTPUT_100",
  Output50: "OUTPUT_50",
  Output20: "OUTPUT_20",
  Output500: "OUTPUT_500",
  Output250: "OUTPUT_250",
} as const;
export type TierV1RouterOutputRequest =
  | (typeof TierV1RouterOutputRequest)[keyof typeof TierV1RouterOutputRequest]
  | (string & {});

export const tierV1RouterOutputRequestSchema: EnumSchema<TierV1RouterOutputRequest> =
  s.enumOf<TierV1RouterOutputRequest>(TierV1RouterOutputRequest);
