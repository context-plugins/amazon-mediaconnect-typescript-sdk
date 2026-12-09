import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * An indication of whether the new output should be enabled or disabled as soon as it is created.
 * If you don't specify the outputStatus field in your request, MediaConnect sets it to ENABLED.
 */
export const OutputStatusAddOutputRequest = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type OutputStatusAddOutputRequest =
  | (typeof OutputStatusAddOutputRequest)[keyof typeof OutputStatusAddOutputRequest]
  | (string & {});

export const outputStatusAddOutputRequestSchema: EnumSchema<OutputStatusAddOutputRequest> =
  s.enumOf<OutputStatusAddOutputRequest>(OutputStatusAddOutputRequest);
