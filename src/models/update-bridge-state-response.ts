import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { desiredStateSchema, type DesiredState } from "./desired-state.js";

export type UpdateBridgeStateResponse = {
  /** The ARN of the updated bridge. */
  bridgeArn?: string;
  /** The new state of the bridge. */
  desiredState?: DesiredState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateBridgeStateResponseSchema: Schema<UpdateBridgeStateResponse> =
  s.object<UpdateBridgeStateResponse>(
    {
      bridgeArn: s.optional(s.string()),
      desiredState: s.optional(s.lazy(() => desiredStateSchema)),
      _keysMap: {
        bridgeArn: "BridgeArn",
        desiredState: "DesiredState",
      },
    },
    { additionalProperties: s.json() },
  );
