import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bridgePlacementVariantSqvzehSchema,
  type BridgePlacementVariantSqvzeh,
} from "./bridge-placement-variant-sqvzeh.js";

export type UpdateGatewayInstanceResponse = {
  /** The state of the instance. ACTIVE or INACTIVE. */
  bridgePlacement?: BridgePlacementVariantSqvzeh;
  /** The ARN of the instance that was updated. */
  gatewayInstanceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateGatewayInstanceResponseSchema: Schema<UpdateGatewayInstanceResponse> =
  s.object<UpdateGatewayInstanceResponse>(
    {
      bridgePlacement: s.optional(s.lazy(() => bridgePlacementVariantSqvzehSchema)),
      gatewayInstanceArn: s.optional(s.string()),
      _keysMap: {
        bridgePlacement: "BridgePlacement",
        gatewayInstanceArn: "GatewayInstanceArn",
      },
    },
    { additionalProperties: s.json() },
  );
