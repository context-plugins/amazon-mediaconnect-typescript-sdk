import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddIngressGatewayBridgeRequest = {
  /** The maximum expected bitrate (in bps) of the ingress bridge. */
  maxBitrate: number;
  /** The maximum number of expected outputs on the ingress bridge. */
  maxOutputs: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addIngressGatewayBridgeRequestSchema: Schema<AddIngressGatewayBridgeRequest> =
  s.object<AddIngressGatewayBridgeRequest>(
    {
      maxBitrate: s.int(),
      maxOutputs: s.int(),
      _keysMap: {
        maxBitrate: "MaxBitrate",
        maxOutputs: "MaxOutputs",
      },
    },
    { additionalProperties: s.json() },
  );
