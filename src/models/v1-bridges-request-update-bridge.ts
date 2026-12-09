import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  updateEgressGatewayBridgeRequestSchema,
  type UpdateEgressGatewayBridgeRequest,
} from "./update-egress-gateway-bridge-request.js";
import { updateFailoverConfigSchema, type UpdateFailoverConfig } from "./update-failover-config.js";
import {
  updateIngressGatewayBridgeRequestSchema,
  type UpdateIngressGatewayBridgeRequest,
} from "./update-ingress-gateway-bridge-request.js";

export type V1BridgesRequestUpdateBridge = {
  egressGatewayBridge?: UpdateEgressGatewayBridgeRequest;
  ingressGatewayBridge?: UpdateIngressGatewayBridgeRequest;
  sourceFailoverConfig?: UpdateFailoverConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1BridgesRequestUpdateBridgeSchema: Schema<V1BridgesRequestUpdateBridge> =
  s.object<V1BridgesRequestUpdateBridge>(
    {
      egressGatewayBridge: s.optional(s.lazy(() => updateEgressGatewayBridgeRequestSchema)),
      ingressGatewayBridge: s.optional(s.lazy(() => updateIngressGatewayBridgeRequestSchema)),
      sourceFailoverConfig: s.optional(s.lazy(() => updateFailoverConfigSchema)),
      _keysMap: {
        egressGatewayBridge: "EgressGatewayBridge",
        ingressGatewayBridge: "IngressGatewayBridge",
        sourceFailoverConfig: "SourceFailoverConfig",
      },
    },
    { additionalProperties: s.json() },
  );
