import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bridgeFlowOutputSchema, type BridgeFlowOutput } from "./bridge-flow-output.js";
import { bridgeNetworkOutputSchema, type BridgeNetworkOutput } from "./bridge-network-output.js";

export type BridgeOutput = {
  flowOutput?: BridgeFlowOutput;
  networkOutput?: BridgeNetworkOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bridgeOutputSchema: Schema<BridgeOutput> = s.object<BridgeOutput>(
  {
    flowOutput: s.optional(s.lazy(() => bridgeFlowOutputSchema)),
    networkOutput: s.optional(s.lazy(() => bridgeNetworkOutputSchema)),
    _keysMap: {
      flowOutput: "FlowOutput",
      networkOutput: "NetworkOutput",
    },
  },
  { additionalProperties: s.json() },
);
