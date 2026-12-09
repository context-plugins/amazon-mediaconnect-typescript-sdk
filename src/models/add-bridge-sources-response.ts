import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bridgeSourceSchema, type BridgeSource } from "./bridge-source.js";

export type AddBridgeSourcesResponse = {
  /** The ARN of the bridge that you added sources to. */
  bridgeArn?: string;
  /** The sources that you added to this bridge. */
  sources?: BridgeSource[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addBridgeSourcesResponseSchema: Schema<AddBridgeSourcesResponse> =
  s.object<AddBridgeSourcesResponse>(
    {
      bridgeArn: s.optional(s.string()),
      sources: s.optional(s.array(s.lazy(() => bridgeSourceSchema))),
      _keysMap: {
        bridgeArn: "BridgeArn",
        sources: "Sources",
      },
    },
    { additionalProperties: s.json() },
  );
