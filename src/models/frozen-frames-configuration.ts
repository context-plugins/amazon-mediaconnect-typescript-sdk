import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateFrozenFramesConfigurationSchema,
  type StateFrozenFramesConfiguration,
} from "./state-frozen-frames-configuration.js";

export type FrozenFramesConfiguration = {
  /** Indicates whether frozen frames detection is enabled or disabled. */
  state: StateFrozenFramesConfiguration;
  /**
   * The number of consecutive seconds of a frozen frame that MediaConnect must detect before it
   * reports an issue.
   */
  thresholdSeconds: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const frozenFramesConfigurationSchema: Schema<FrozenFramesConfiguration> =
  s.object<FrozenFramesConfiguration>(
    {
      state: stateFrozenFramesConfigurationSchema,
      thresholdSeconds: s.int(),
      _keysMap: {
        state: "State",
        thresholdSeconds: "ThresholdSeconds",
      },
    },
    { additionalProperties: s.json() },
  );
