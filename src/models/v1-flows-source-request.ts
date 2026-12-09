import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { setSourceRequestSchema, type SetSourceRequest } from "./set-source-request.js";

export type V1FlowsSourceRequest = {
  /** A list of sources that you want to add to the flow. */
  sources: SetSourceRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1FlowsSourceRequestSchema: Schema<V1FlowsSourceRequest> = s.object<V1FlowsSourceRequest>(
  {
    sources: s.array(s.lazy(() => setSourceRequestSchema)),
    _keysMap: {
      sources: "Sources",
    },
  },
  { additionalProperties: s.json() },
);
