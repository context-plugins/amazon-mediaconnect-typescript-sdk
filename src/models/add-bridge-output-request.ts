import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  addBridgeNetworkOutputRequestSchema,
  type AddBridgeNetworkOutputRequest,
} from "./add-bridge-network-output-request.js";

export type AddBridgeOutputRequest = {
  networkOutput?: AddBridgeNetworkOutputRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addBridgeOutputRequestSchema: Schema<AddBridgeOutputRequest> = s.object<AddBridgeOutputRequest>(
  {
    networkOutput: s.optional(s.lazy(() => addBridgeNetworkOutputRequestSchema)),
    _keysMap: {
      networkOutput: "NetworkOutput",
    },
  },
  { additionalProperties: s.json() },
);
