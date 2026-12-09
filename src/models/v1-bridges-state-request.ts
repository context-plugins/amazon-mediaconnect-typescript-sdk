import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  desiredStateV1BridgesStateRequestSchema,
  type DesiredStateV1BridgesStateRequest,
} from "./desired-state-v1-bridges-state-request.js";

export type V1BridgesStateRequest = {
  /** The desired state for the bridge. */
  desiredState: DesiredStateV1BridgesStateRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1BridgesStateRequestSchema: Schema<V1BridgesStateRequest> = s.object<V1BridgesStateRequest>(
  {
    desiredState: desiredStateV1BridgesStateRequestSchema,
    _keysMap: {
      desiredState: "DesiredState",
    },
  },
  { additionalProperties: s.json() },
);
