import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether frozen frames detection is enabled or disabled. */
export const StateFrozenFramesConfiguration = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StateFrozenFramesConfiguration =
  | (typeof StateFrozenFramesConfiguration)[keyof typeof StateFrozenFramesConfiguration]
  | (string & {});

export const stateFrozenFramesConfigurationSchema: EnumSchema<StateFrozenFramesConfiguration> =
  s.enumOf<StateFrozenFramesConfiguration>(StateFrozenFramesConfiguration);
