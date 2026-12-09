import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether the FrozenFrames metric is enabled or disabled. */
export const StateFrozenFrames = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StateFrozenFrames = (typeof StateFrozenFrames)[keyof typeof StateFrozenFrames] | (string & {});

export const stateFrozenFramesSchema: EnumSchema<StateFrozenFrames> =
  s.enumOf<StateFrozenFrames>(StateFrozenFrames);
