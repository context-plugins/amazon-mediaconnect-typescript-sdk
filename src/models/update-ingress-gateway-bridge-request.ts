import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateIngressGatewayBridgeRequest = {
  /** The maximum expected bitrate (in bps). */
  maxBitrate?: number;
  /** The maximum number of expected outputs. */
  maxOutputs?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateIngressGatewayBridgeRequestSchema: Schema<UpdateIngressGatewayBridgeRequest> =
  s.object<UpdateIngressGatewayBridgeRequest>(
    {
      maxBitrate: s.optional(s.int()),
      maxOutputs: s.optional(s.int()),
      _keysMap: {
        maxBitrate: "MaxBitrate",
        maxOutputs: "MaxOutputs",
      },
    },
    { additionalProperties: s.json() },
  );
