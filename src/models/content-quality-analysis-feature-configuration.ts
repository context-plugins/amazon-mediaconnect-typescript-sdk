import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  blackFramesConfigurationSchema,
  type BlackFramesConfiguration,
} from "./black-frames-configuration.js";
import {
  frozenFramesConfigurationSchema,
  type FrozenFramesConfiguration,
} from "./frozen-frames-configuration.js";
import {
  silentAudioConfigurationSchema,
  type SilentAudioConfiguration,
} from "./silent-audio-configuration.js";

export type ContentQualityAnalysisFeatureConfiguration = {
  blackFrames?: BlackFramesConfiguration;
  frozenFrames?: FrozenFramesConfiguration;
  silentAudio?: SilentAudioConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contentQualityAnalysisFeatureConfigurationSchema: Schema<ContentQualityAnalysisFeatureConfiguration> =
  s.object<ContentQualityAnalysisFeatureConfiguration>(
    {
      blackFrames: s.optional(s.lazy(() => blackFramesConfigurationSchema)),
      frozenFrames: s.optional(s.lazy(() => frozenFramesConfigurationSchema)),
      silentAudio: s.optional(s.lazy(() => silentAudioConfigurationSchema)),
      _keysMap: {
        blackFrames: "BlackFrames",
        frozenFrames: "FrozenFrames",
        silentAudio: "SilentAudio",
      },
    },
    { additionalProperties: s.json() },
  );
