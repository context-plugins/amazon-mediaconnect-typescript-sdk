import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  addBridgeFlowSourceRequestSchema,
  type AddBridgeFlowSourceRequest,
} from "./add-bridge-flow-source-request.js";
import {
  addBridgeNetworkSourceRequestSchema,
  type AddBridgeNetworkSourceRequest,
} from "./add-bridge-network-source-request.js";

export type AddBridgeSourceRequest = {
  flowSource?: AddBridgeFlowSourceRequest;
  networkSource?: AddBridgeNetworkSourceRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addBridgeSourceRequestSchema: Schema<AddBridgeSourceRequest> = s.object<AddBridgeSourceRequest>(
  {
    flowSource: s.optional(s.lazy(() => addBridgeFlowSourceRequestSchema)),
    networkSource: s.optional(s.lazy(() => addBridgeNetworkSourceRequestSchema)),
    _keysMap: {
      flowSource: "FlowSource",
      networkSource: "NetworkSource",
    },
  },
  { additionalProperties: s.json() },
);
