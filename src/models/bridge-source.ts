import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bridgeFlowSourceSchema, type BridgeFlowSource } from "./bridge-flow-source.js";
import { bridgeNetworkSourceSchema, type BridgeNetworkSource } from "./bridge-network-source.js";

export type BridgeSource = {
  flowSource?: BridgeFlowSource;
  networkSource?: BridgeNetworkSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bridgeSourceSchema: Schema<BridgeSource> = s.object<BridgeSource>(
  {
    flowSource: s.optional(s.lazy(() => bridgeFlowSourceSchema)),
    networkSource: s.optional(s.lazy(() => bridgeNetworkSourceSchema)),
    _keysMap: {
      flowSource: "FlowSource",
      networkSource: "NetworkSource",
    },
  },
  { additionalProperties: s.json() },
);
