import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceSchema, type Source } from "./source.js";

export type AddFlowSourcesResponse = {
  /** The ARN of the flow that these sources were added to. */
  flowArn?: string;
  /** The details of the newly added sources. */
  sources?: Source[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addFlowSourcesResponseSchema: Schema<AddFlowSourcesResponse> = s.object<AddFlowSourcesResponse>(
  {
    flowArn: s.optional(s.string()),
    sources: s.optional(s.array(s.lazy(() => sourceSchema))),
    _keysMap: {
      flowArn: "FlowArn",
      sources: "Sources",
    },
  },
  { additionalProperties: s.json() },
);
