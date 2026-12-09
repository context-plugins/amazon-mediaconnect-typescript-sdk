import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addBridgeOutputRequestSchema, type AddBridgeOutputRequest } from "./add-bridge-output-request.js";
import { addBridgeSourceRequestSchema, type AddBridgeSourceRequest } from "./add-bridge-source-request.js";
import {
  addEgressGatewayBridgeRequestSchema,
  type AddEgressGatewayBridgeRequest,
} from "./add-egress-gateway-bridge-request.js";
import {
  addIngressGatewayBridgeRequestSchema,
  type AddIngressGatewayBridgeRequest,
} from "./add-ingress-gateway-bridge-request.js";
import { failoverConfigSchema, type FailoverConfig } from "./failover-config.js";

export type V1BridgesRequest = {
  egressGatewayBridge?: AddEgressGatewayBridgeRequest;
  ingressGatewayBridge?: AddIngressGatewayBridgeRequest;
  /** The name of the bridge. This name can not be modified after the bridge is created. */
  name: string;
  /** The outputs that you want to add to this bridge. */
  outputs?: AddBridgeOutputRequest[];
  /** The bridge placement Amazon Resource Number (ARN). */
  placementArn: string;
  sourceFailoverConfig?: FailoverConfig;
  /** The sources that you want to add to this bridge. */
  sources: AddBridgeSourceRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1BridgesRequestSchema: Schema<V1BridgesRequest> = s.object<V1BridgesRequest>(
  {
    egressGatewayBridge: s.optional(s.lazy(() => addEgressGatewayBridgeRequestSchema)),
    ingressGatewayBridge: s.optional(s.lazy(() => addIngressGatewayBridgeRequestSchema)),
    name: s.string(),
    outputs: s.optional(s.array(s.lazy(() => addBridgeOutputRequestSchema))),
    placementArn: s.string(),
    sourceFailoverConfig: s.optional(s.lazy(() => failoverConfigSchema)),
    sources: s.array(s.lazy(() => addBridgeSourceRequestSchema)),
    _keysMap: {
      egressGatewayBridge: "EgressGatewayBridge",
      ingressGatewayBridge: "IngressGatewayBridge",
      name: "Name",
      outputs: "Outputs",
      placementArn: "PlacementArn",
      sourceFailoverConfig: "SourceFailoverConfig",
      sources: "Sources",
    },
  },
  { additionalProperties: s.json() },
);
