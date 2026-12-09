import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gatewayInstanceSchema, type GatewayInstance } from "./gateway-instance.js";

export type DescribeGatewayInstanceResponse = {
  gatewayInstance?: GatewayInstance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGatewayInstanceResponseSchema: Schema<DescribeGatewayInstanceResponse> =
  s.object<DescribeGatewayInstanceResponse>(
    {
      gatewayInstance: s.optional(s.lazy(() => gatewayInstanceSchema)),
      _keysMap: {
        gatewayInstance: "GatewayInstance",
      },
    },
    { additionalProperties: s.json() },
  );
