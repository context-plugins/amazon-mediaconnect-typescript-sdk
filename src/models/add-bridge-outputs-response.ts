import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bridgeOutputSchema, type BridgeOutput } from "./bridge-output.js";

export type AddBridgeOutputsResponse = {
  /** The ARN of the bridge that you added outputs to. */
  bridgeArn?: string;
  /** The outputs that you added to this bridge. */
  outputs?: BridgeOutput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addBridgeOutputsResponseSchema: Schema<AddBridgeOutputsResponse> =
  s.object<AddBridgeOutputsResponse>(
    {
      bridgeArn: s.optional(s.string()),
      outputs: s.optional(s.array(s.lazy(() => bridgeOutputSchema))),
      _keysMap: {
        bridgeArn: "BridgeArn",
        outputs: "Outputs",
      },
    },
    { additionalProperties: s.json() },
  );
