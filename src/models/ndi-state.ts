import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A setting that controls whether NDI® sources or outputs can be used in the flow. The default
 * value is DISABLED. This value must be set as ENABLED for your flow to support NDI sources or
 * outputs.
 */
export const NdiState = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type NdiState = (typeof NdiState)[keyof typeof NdiState] | (string & {});

export const ndiStateSchema: EnumSchema<NdiState> = s.enumOf<NdiState>(NdiState);
