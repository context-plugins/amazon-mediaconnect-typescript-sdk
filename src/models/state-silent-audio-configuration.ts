import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether silent audio detection is enabled or disabled. */
export const StateSilentAudioConfiguration = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StateSilentAudioConfiguration =
  | (typeof StateSilentAudioConfiguration)[keyof typeof StateSilentAudioConfiguration]
  | (string & {});

export const stateSilentAudioConfigurationSchema: EnumSchema<StateSilentAudioConfiguration> =
  s.enumOf<StateSilentAudioConfiguration>(StateSilentAudioConfiguration);
