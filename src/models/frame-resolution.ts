import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FrameResolution = {
  /** The number of pixels in the height of the video frame. */
  frameHeight: number;
  /** The number of pixels in the width of the video frame. */
  frameWidth: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const frameResolutionSchema: Schema<FrameResolution> = s.object<FrameResolution>(
  {
    frameHeight: s.int(),
    frameWidth: s.int(),
    _keysMap: {
      frameHeight: "FrameHeight",
      frameWidth: "FrameWidth",
    },
  },
  { additionalProperties: s.json() },
);
