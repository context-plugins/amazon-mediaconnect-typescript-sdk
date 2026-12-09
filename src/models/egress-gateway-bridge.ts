import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EgressGatewayBridge = {
  /** The ID of the instance running this bridge. */
  instanceId?: string;
  /** The maximum expected bitrate (in bps) of the egress bridge. */
  maxBitrate: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const egressGatewayBridgeSchema: Schema<EgressGatewayBridge> = s.object<EgressGatewayBridge>(
  {
    instanceId: s.optional(s.string()),
    maxBitrate: s.int(),
    _keysMap: {
      instanceId: "InstanceId",
      maxBitrate: "MaxBitrate",
    },
  },
  { additionalProperties: s.json() },
);
