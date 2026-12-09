import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addBridgeOutputRequestSchema, type AddBridgeOutputRequest } from "./add-bridge-output-request.js";

export type V1BridgesOutputsRequest = {
  /** The outputs that you want to add to this bridge. */
  outputs: AddBridgeOutputRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1BridgesOutputsRequestSchema: Schema<V1BridgesOutputsRequest> =
  s.object<V1BridgesOutputsRequest>(
    {
      outputs: s.array(s.lazy(() => addBridgeOutputRequestSchema)),
      _keysMap: {
        outputs: "Outputs",
      },
    },
    { additionalProperties: s.json() },
  );
