import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** An indication of whether the output is transmitting data or not. */
export const OutputStatus = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type OutputStatus = (typeof OutputStatus)[keyof typeof OutputStatus] | (string & {});

export const outputStatusSchema: EnumSchema<OutputStatus> = s.enumOf<OutputStatus>(OutputStatus);
