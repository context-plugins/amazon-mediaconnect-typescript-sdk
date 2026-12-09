import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteGatewayResponse = {
  /** The ARN of the gateway that was deleted. */
  gatewayArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteGatewayResponseSchema: Schema<DeleteGatewayResponse> = s.object<DeleteGatewayResponse>(
  {
    gatewayArn: s.optional(s.string()),
    _keysMap: {
      gatewayArn: "GatewayArn",
    },
  },
  { additionalProperties: s.json() },
);
