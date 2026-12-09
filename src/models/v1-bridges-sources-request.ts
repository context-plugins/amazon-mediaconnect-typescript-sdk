import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addBridgeSourceRequestSchema, type AddBridgeSourceRequest } from "./add-bridge-source-request.js";

export type V1BridgesSourcesRequest = {
  /** The sources that you want to add to this bridge. */
  sources: AddBridgeSourceRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1BridgesSourcesRequestSchema: Schema<V1BridgesSourcesRequest> =
  s.object<V1BridgesSourcesRequest>(
    {
      sources: s.array(s.lazy(() => addBridgeSourceRequestSchema)),
      _keysMap: {
        sources: "Sources",
      },
    },
    { additionalProperties: s.json() },
  );
