import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAwsMediaConnectFlowsApiSchema,
  type StateAwsMediaConnectFlowsApi,
} from "./state-aws-media-connect-flows-api.js";

export type SilentAudio = {
  /** Indicates whether the SilentAudio metric is enabled or disabled. */
  state?: StateAwsMediaConnectFlowsApi;
  /** Specifies the number of consecutive seconds of silence that triggers an event or alert. */
  thresholdSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const silentAudioSchema: Schema<SilentAudio> = s.object<SilentAudio>(
  {
    state: s.optional(s.lazy(() => stateAwsMediaConnectFlowsApiSchema)),
    thresholdSeconds: s.optional(s.int()),
    _keysMap: {
      state: "State",
      thresholdSeconds: "ThresholdSeconds",
    },
  },
  { additionalProperties: s.json() },
);
