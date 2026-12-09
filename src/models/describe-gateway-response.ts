import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gatewaySchema, type Gateway } from "./gateway.js";

export type DescribeGatewayResponse = {
  gateway?: Gateway;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGatewayResponseSchema: Schema<DescribeGatewayResponse> =
  s.object<DescribeGatewayResponse>(
    {
      gateway: s.optional(s.lazy(() => gatewaySchema)),
      _keysMap: {
        gateway: "Gateway",
      },
    },
    { additionalProperties: s.json() },
  );
