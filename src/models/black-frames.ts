import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateBlackFramesSchema, type StateBlackFrames } from "./state-black-frames.js";

export type BlackFrames = {
  /** Indicates whether the BlackFrames metric is enabled or disabled. */
  state?: StateBlackFrames;
  /**
   * Specifies the number of consecutive seconds of black frames that triggers an event or alert.
   */
  thresholdSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blackFramesSchema: Schema<BlackFrames> = s.object<BlackFrames>(
  {
    state: s.optional(s.lazy(() => stateBlackFramesSchema)),
    thresholdSeconds: s.optional(s.int()),
    _keysMap: {
      state: "State",
      thresholdSeconds: "ThresholdSeconds",
    },
  },
  { additionalProperties: s.json() },
);
