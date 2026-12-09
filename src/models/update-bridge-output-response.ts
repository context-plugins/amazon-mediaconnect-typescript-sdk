import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bridgeOutputSchema, type BridgeOutput } from "./bridge-output.js";

export type UpdateBridgeOutputResponse = {
  /** The ARN of the bridge that was updated. */
  bridgeArn?: string;
  output?: BridgeOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateBridgeOutputResponseSchema: Schema<UpdateBridgeOutputResponse> =
  s.object<UpdateBridgeOutputResponse>(
    {
      bridgeArn: s.optional(s.string()),
      output: s.optional(s.lazy(() => bridgeOutputSchema)),
      _keysMap: {
        bridgeArn: "BridgeArn",
        output: "Output",
      },
    },
    { additionalProperties: s.json() },
  );
