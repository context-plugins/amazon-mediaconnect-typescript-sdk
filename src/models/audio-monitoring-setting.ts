import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { silentAudioSchema, type SilentAudio } from "./silent-audio.js";

export type AudioMonitoringSetting = {
  silentAudio?: SilentAudio;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioMonitoringSettingSchema: Schema<AudioMonitoringSetting> = s.object<AudioMonitoringSetting>(
  {
    silentAudio: s.optional(s.lazy(() => silentAudioSchema)),
    _keysMap: {
      silentAudio: "SilentAudio",
    },
  },
  { additionalProperties: s.json() },
);
