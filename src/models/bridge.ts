import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bridgeOutputSchema, type BridgeOutput } from "./bridge-output.js";
import { bridgeSourceSchema, type BridgeSource } from "./bridge-source.js";
import { bridgeStateSchema, type BridgeState } from "./bridge-state.js";
import { egressGatewayBridgeSchema, type EgressGatewayBridge } from "./egress-gateway-bridge.js";
import { failoverConfigSchema, type FailoverConfig } from "./failover-config.js";
import { ingressGatewayBridgeSchema, type IngressGatewayBridge } from "./ingress-gateway-bridge.js";
import { messageDetailSchema, type MessageDetail } from "./message-detail.js";

export type Bridge = {
  /** The Amazon Resource Number (ARN) of the bridge. */
  bridgeArn: string;
  /** Messages with details about the bridge. */
  bridgeMessages?: MessageDetail[];
  /** The state of the bridge. */
  bridgeState: BridgeState;
  egressGatewayBridge?: EgressGatewayBridge;
  ingressGatewayBridge?: IngressGatewayBridge;
  /** The name of the bridge. */
  name: string;
  /** The outputs on this bridge. */
  outputs?: BridgeOutput[];
  /** The placement Amazon Resource Number (ARN) of the bridge. */
  placementArn: string;
  sourceFailoverConfig?: FailoverConfig;
  /** The sources on this bridge. */
  sources?: BridgeSource[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bridgeSchema: Schema<Bridge> = s.object<Bridge>(
  {
    bridgeArn: s.string(),
    bridgeMessages: s.optional(s.array(s.lazy(() => messageDetailSchema))),
    bridgeState: bridgeStateSchema,
    egressGatewayBridge: s.optional(s.lazy(() => egressGatewayBridgeSchema)),
    ingressGatewayBridge: s.optional(s.lazy(() => ingressGatewayBridgeSchema)),
    name: s.string(),
    outputs: s.optional(s.array(s.lazy(() => bridgeOutputSchema))),
    placementArn: s.string(),
    sourceFailoverConfig: s.optional(s.lazy(() => failoverConfigSchema)),
    sources: s.optional(s.array(s.lazy(() => bridgeSourceSchema))),
    _keysMap: {
      bridgeArn: "BridgeArn",
      bridgeMessages: "BridgeMessages",
      bridgeState: "BridgeState",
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
