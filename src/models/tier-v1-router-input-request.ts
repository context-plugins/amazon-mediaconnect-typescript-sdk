import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The updated tier level for the router input. The tier sets the maximum bitrate, in Mbps, for the
 * router input. Valid values include the following: INPUT_20 – 20 Mbps INPUT_50 – 50 Mbps INPUT_100
 * – 100 Mbps INPUT_250 – 250 Mbps INPUT_500 – 500 Mbps The 250 Mbps and 500 Mbps tiers are
 * high-bitrate tiers that support TR-07 (JPEG XS) workflows.
 */
export const TierV1RouterInputRequest = {
  Input100: "INPUT_100",
  Input50: "INPUT_50",
  Input20: "INPUT_20",
  Input500: "INPUT_500",
  Input250: "INPUT_250",
} as const;
export type TierV1RouterInputRequest =
  | (typeof TierV1RouterInputRequest)[keyof typeof TierV1RouterInputRequest]
  | (string & {});

export const tierV1RouterInputRequestSchema: EnumSchema<TierV1RouterInputRequest> =
  s.enumOf<TierV1RouterInputRequest>(TierV1RouterInputRequest);
