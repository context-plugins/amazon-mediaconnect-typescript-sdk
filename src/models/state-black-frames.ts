import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether the BlackFrames metric is enabled or disabled. */
export const StateBlackFrames = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StateBlackFrames = (typeof StateBlackFrames)[keyof typeof StateBlackFrames] | (string & {});

export const stateBlackFramesSchema: EnumSchema<StateBlackFrames> =
  s.enumOf<StateBlackFrames>(StateBlackFrames);
