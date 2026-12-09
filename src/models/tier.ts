import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The tier level for the router input. The tier sets the maximum bitrate, in Mbps, for the router
 * input. Valid values include the following: INPUT_20 – 20 Mbps INPUT_50 – 50 Mbps INPUT_100 – 100
 * Mbps INPUT_250 – 250 Mbps INPUT_500 – 500 Mbps The 250 Mbps and 500 Mbps tiers are high-bitrate
 * tiers that support TR-07 (JPEG XS) workflows.
 */
export const Tier = {
  Input100: "INPUT_100",
  Input50: "INPUT_50",
  Input20: "INPUT_20",
  Input500: "INPUT_500",
  Input250: "INPUT_250",
} as const;
export type Tier = (typeof Tier)[keyof typeof Tier] | (string & {});

export const tierSchema: EnumSchema<Tier> = s.enumOf<Tier>(Tier);
