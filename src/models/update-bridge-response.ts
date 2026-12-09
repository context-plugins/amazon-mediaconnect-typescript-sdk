import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bridgeSchema, type Bridge } from "./bridge.js";

export type UpdateBridgeResponse = {
  bridge?: Bridge;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateBridgeResponseSchema: Schema<UpdateBridgeResponse> = s.object<UpdateBridgeResponse>(
  {
    bridge: s.optional(s.lazy(() => bridgeSchema)),
    _keysMap: {
      bridge: "Bridge",
    },
  },
  { additionalProperties: s.json() },
);
