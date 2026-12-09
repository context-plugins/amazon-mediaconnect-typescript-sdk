import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  updateBridgeFlowSourceRequestSchema,
  type UpdateBridgeFlowSourceRequest,
} from "./update-bridge-flow-source-request.js";
import {
  updateBridgeNetworkSourceRequestSchema,
  type UpdateBridgeNetworkSourceRequest,
} from "./update-bridge-network-source-request.js";

export type V1BridgesSourcesRequestUpdateBridgeSource = {
  flowSource?: UpdateBridgeFlowSourceRequest;
  networkSource?: UpdateBridgeNetworkSourceRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1BridgesSourcesRequestUpdateBridgeSourceSchema: Schema<V1BridgesSourcesRequestUpdateBridgeSource> =
  s.object<V1BridgesSourcesRequestUpdateBridgeSource>(
    {
      flowSource: s.optional(s.lazy(() => updateBridgeFlowSourceRequestSchema)),
      networkSource: s.optional(s.lazy(() => updateBridgeNetworkSourceRequestSchema)),
      _keysMap: {
        flowSource: "FlowSource",
        networkSource: "NetworkSource",
      },
    },
    { additionalProperties: s.json() },
  );
