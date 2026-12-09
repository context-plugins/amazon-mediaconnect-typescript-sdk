import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateFrozenFramesSchema, type StateFrozenFrames } from "./state-frozen-frames.js";

export type FrozenFrames = {
  /** Indicates whether the FrozenFrames metric is enabled or disabled. */
  state?: StateFrozenFrames;
  /**
   * Specifies the number of consecutive seconds of a static image that triggers an event or alert.
   */
  thresholdSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const frozenFramesSchema: Schema<FrozenFrames> = s.object<FrozenFrames>(
  {
    state: s.optional(s.lazy(() => stateFrozenFramesSchema)),
    thresholdSeconds: s.optional(s.int()),
    _keysMap: {
      state: "State",
      thresholdSeconds: "ThresholdSeconds",
    },
  },
  { additionalProperties: s.json() },
);
