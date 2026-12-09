import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteBridgeResponse = {
  /** The ARN of the deleted bridge. */
  bridgeArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteBridgeResponseSchema: Schema<DeleteBridgeResponse> = s.object<DeleteBridgeResponse>(
  {
    bridgeArn: s.optional(s.string()),
    _keysMap: {
      bridgeArn: "BridgeArn",
    },
  },
  { additionalProperties: s.json() },
);
