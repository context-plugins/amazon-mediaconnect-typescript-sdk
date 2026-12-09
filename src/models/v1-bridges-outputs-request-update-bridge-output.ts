import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  updateBridgeNetworkOutputRequestSchema,
  type UpdateBridgeNetworkOutputRequest,
} from "./update-bridge-network-output-request.js";

export type V1BridgesOutputsRequestUpdateBridgeOutput = {
  networkOutput?: UpdateBridgeNetworkOutputRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1BridgesOutputsRequestUpdateBridgeOutputSchema: Schema<V1BridgesOutputsRequestUpdateBridgeOutput> =
  s.object<V1BridgesOutputsRequestUpdateBridgeOutput>(
    {
      networkOutput: s.optional(s.lazy(() => updateBridgeNetworkOutputRequestSchema)),
      _keysMap: {
        networkOutput: "NetworkOutput",
      },
    },
    { additionalProperties: s.json() },
  );
