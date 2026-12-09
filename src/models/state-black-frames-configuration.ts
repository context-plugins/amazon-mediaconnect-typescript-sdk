import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether black frames detection is enabled or disabled. */
export const StateBlackFramesConfiguration = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StateBlackFramesConfiguration =
  | (typeof StateBlackFramesConfiguration)[keyof typeof StateBlackFramesConfiguration]
  | (string & {});

export const stateBlackFramesConfigurationSchema: EnumSchema<StateBlackFramesConfiguration> =
  s.enumOf<StateBlackFramesConfiguration>(StateBlackFramesConfiguration);
