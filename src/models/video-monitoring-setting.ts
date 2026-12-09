import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blackFramesSchema, type BlackFrames } from "./black-frames.js";
import { frozenFramesSchema, type FrozenFrames } from "./frozen-frames.js";

export type VideoMonitoringSetting = {
  blackFrames?: BlackFrames;
  frozenFrames?: FrozenFrames;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoMonitoringSettingSchema: Schema<VideoMonitoringSetting> = s.object<VideoMonitoringSetting>(
  {
    blackFrames: s.optional(s.lazy(() => blackFramesSchema)),
    frozenFrames: s.optional(s.lazy(() => frozenFramesSchema)),
    _keysMap: {
      blackFrames: "BlackFrames",
      frozenFrames: "FrozenFrames",
    },
  },
  { additionalProperties: s.json() },
);
