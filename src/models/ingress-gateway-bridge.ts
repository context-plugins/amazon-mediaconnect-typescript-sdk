import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IngressGatewayBridge = {
  /** The ID of the instance running this bridge. */
  instanceId?: string;
  /** The maximum expected bitrate (in bps) of the ingress bridge. */
  maxBitrate: number;
  /** The maximum number of outputs on the ingress bridge. */
  maxOutputs: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ingressGatewayBridgeSchema: Schema<IngressGatewayBridge> = s.object<IngressGatewayBridge>(
  {
    instanceId: s.optional(s.string()),
    maxBitrate: s.int(),
    maxOutputs: s.int(),
    _keysMap: {
      instanceId: "InstanceId",
      maxBitrate: "MaxBitrate",
      maxOutputs: "MaxOutputs",
    },
  },
  { additionalProperties: s.json() },
);
