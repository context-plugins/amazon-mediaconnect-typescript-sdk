import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BridgeFlowOutput = {
  /** The Amazon Resource Number (ARN) of the cloud flow. */
  flowArn: string;
  /** The Amazon Resource Number (ARN) of the flow source. */
  flowSourceArn: string;
  /** The name of the bridge's output. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bridgeFlowOutputSchema: Schema<BridgeFlowOutput> = s.object<BridgeFlowOutput>(
  {
    flowArn: s.string(),
    flowSourceArn: s.string(),
    name: s.string(),
    _keysMap: {
      flowArn: "FlowArn",
      flowSourceArn: "FlowSourceArn",
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
