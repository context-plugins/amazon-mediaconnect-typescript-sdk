import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceStateSchema, type InstanceState } from "./instance-state.js";

export type DeregisterGatewayInstanceResponse = {
  /** The ARN of the instance. */
  gatewayInstanceArn?: string;
  /** The status of the instance. */
  instanceState?: InstanceState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deregisterGatewayInstanceResponseSchema: Schema<DeregisterGatewayInstanceResponse> =
  s.object<DeregisterGatewayInstanceResponse>(
    {
      gatewayInstanceArn: s.optional(s.string()),
      instanceState: s.optional(s.lazy(() => instanceStateSchema)),
      _keysMap: {
        gatewayInstanceArn: "GatewayInstanceArn",
        instanceState: "InstanceState",
      },
    },
    { additionalProperties: s.json() },
  );
