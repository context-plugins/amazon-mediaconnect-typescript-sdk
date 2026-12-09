import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Determines the processing capacity and feature set of the flow. */
export const FlowSize = {
  Medium: "MEDIUM",
  Large: "LARGE",
  Large4X: "LARGE_4X",
} as const;
export type FlowSize = (typeof FlowSize)[keyof typeof FlowSize] | (string & {});

export const flowSizeSchema: EnumSchema<FlowSize> = s.enumOf<FlowSize>(FlowSize);
