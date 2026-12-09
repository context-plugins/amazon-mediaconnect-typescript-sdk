import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateSilentAudioConfigurationSchema,
  type StateSilentAudioConfiguration,
} from "./state-silent-audio-configuration.js";

export type SilentAudioConfiguration = {
  /** Indicates whether silent audio detection is enabled or disabled. */
  state: StateSilentAudioConfiguration;
  /**
   * The number of consecutive seconds of silence that MediaConnect must detect before it reports an
   * issue.
   */
  thresholdSeconds: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const silentAudioConfigurationSchema: Schema<SilentAudioConfiguration> =
  s.object<SilentAudioConfiguration>(
    {
      state: stateSilentAudioConfigurationSchema,
      thresholdSeconds: s.int(),
      _keysMap: {
        state: "State",
        thresholdSeconds: "ThresholdSeconds",
      },
    },
    { additionalProperties: s.json() },
  );
