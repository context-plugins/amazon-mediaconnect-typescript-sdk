import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddEgressGatewayBridgeRequest = {
  /** The maximum expected bitrate (in bps) of the egress bridge. */
  maxBitrate: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addEgressGatewayBridgeRequestSchema: Schema<AddEgressGatewayBridgeRequest> =
  s.object<AddEgressGatewayBridgeRequest>(
    {
      maxBitrate: s.int(),
      _keysMap: {
        maxBitrate: "MaxBitrate",
      },
    },
    { additionalProperties: s.json() },
  );
