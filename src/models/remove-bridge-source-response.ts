import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveBridgeSourceResponse = {
  /** The ARN of the bridge from which the source was removed. */
  bridgeArn?: string;
  /** The name of the bridge source that was removed. */
  sourceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeBridgeSourceResponseSchema: Schema<RemoveBridgeSourceResponse> =
  s.object<RemoveBridgeSourceResponse>(
    {
      bridgeArn: s.optional(s.string()),
      sourceName: s.optional(s.string()),
      _keysMap: {
        bridgeArn: "BridgeArn",
        sourceName: "SourceName",
      },
    },
    { additionalProperties: s.json() },
  );
