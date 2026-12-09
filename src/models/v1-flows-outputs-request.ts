import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addOutputRequestSchema, type AddOutputRequest } from "./add-output-request.js";

export type V1FlowsOutputsRequest = {
  /** A list of outputs that you want to add to the flow. */
  outputs: AddOutputRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1FlowsOutputsRequestSchema: Schema<V1FlowsOutputsRequest> = s.object<V1FlowsOutputsRequest>(
  {
    outputs: s.array(s.lazy(() => addOutputRequestSchema)),
    _keysMap: {
      outputs: "Outputs",
    },
  },
  { additionalProperties: s.json() },
);
