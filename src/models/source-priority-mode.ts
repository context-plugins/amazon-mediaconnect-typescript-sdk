import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The mode for determining source priority in failover configurations. */
export const SourcePriorityMode = {
  NoPriority: "NO_PRIORITY",
  PrimarySecondary: "PRIMARY_SECONDARY",
} as const;
export type SourcePriorityMode = (typeof SourcePriorityMode)[keyof typeof SourcePriorityMode] | (string & {});

export const sourcePriorityModeSchema: EnumSchema<SourcePriorityMode> =
  s.enumOf<SourcePriorityMode>(SourcePriorityMode);
