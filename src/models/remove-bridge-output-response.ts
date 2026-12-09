import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveBridgeOutputResponse = {
  /** The ARN of the bridge from which the output was removed. */
  bridgeArn?: string;
  /** The name of the bridge output that was removed. */
  outputName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeBridgeOutputResponseSchema: Schema<RemoveBridgeOutputResponse> =
  s.object<RemoveBridgeOutputResponse>(
    {
      bridgeArn: s.optional(s.string()),
      outputName: s.optional(s.string()),
      _keysMap: {
        bridgeArn: "BridgeArn",
        outputName: "OutputName",
      },
    },
    { additionalProperties: s.json() },
  );
