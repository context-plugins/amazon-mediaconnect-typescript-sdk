import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateEgressGatewayBridgeRequest = {
  /** The maximum expected bitrate (in bps). */
  maxBitrate?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEgressGatewayBridgeRequestSchema: Schema<UpdateEgressGatewayBridgeRequest> =
  s.object<UpdateEgressGatewayBridgeRequest>(
    {
      maxBitrate: s.optional(s.int()),
      _keysMap: {
        maxBitrate: "MaxBitrate",
      },
    },
    { additionalProperties: s.json() },
  );
