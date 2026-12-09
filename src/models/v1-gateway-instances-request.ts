import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bridgePlacementVariantSqvzehSchema,
  type BridgePlacementVariantSqvzeh,
} from "./bridge-placement-variant-sqvzeh.js";

export type V1GatewayInstancesRequest = {
  /** The state of the instance. ACTIVE or INACTIVE. */
  bridgePlacement?: BridgePlacementVariantSqvzeh;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1GatewayInstancesRequestSchema: Schema<V1GatewayInstancesRequest> =
  s.object<V1GatewayInstancesRequest>(
    {
      bridgePlacement: s.optional(s.lazy(() => bridgePlacementVariantSqvzehSchema)),
      _keysMap: {
        bridgePlacement: "BridgePlacement",
      },
    },
    { additionalProperties: s.json() },
  );
