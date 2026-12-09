import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateBlackFramesConfigurationSchema,
  type StateBlackFramesConfiguration,
} from "./state-black-frames-configuration.js";

export type BlackFramesConfiguration = {
  /** Indicates whether black frames detection is enabled or disabled. */
  state: StateBlackFramesConfiguration;
  /**
   * The number of consecutive seconds of black frames that MediaConnect must detect before it
   * reports an issue.
   */
  thresholdSeconds: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blackFramesConfigurationSchema: Schema<BlackFramesConfiguration> =
  s.object<BlackFramesConfiguration>(
    {
      state: stateBlackFramesConfigurationSchema,
      thresholdSeconds: s.int(),
      _keysMap: {
        state: "State",
        thresholdSeconds: "ThresholdSeconds",
      },
    },
    { additionalProperties: s.json() },
  );
