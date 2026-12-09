import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bridgeSourceSchema, type BridgeSource } from "./bridge-source.js";

export type UpdateBridgeSourceResponse = {
  /** The ARN of the updated bridge source. */
  bridgeArn?: string;
  source?: BridgeSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateBridgeSourceResponseSchema: Schema<UpdateBridgeSourceResponse> =
  s.object<UpdateBridgeSourceResponse>(
    {
      bridgeArn: s.optional(s.string()),
      source: s.optional(s.lazy(() => bridgeSourceSchema)),
      _keysMap: {
        bridgeArn: "BridgeArn",
        source: "Source",
      },
    },
    { additionalProperties: s.json() },
  );
