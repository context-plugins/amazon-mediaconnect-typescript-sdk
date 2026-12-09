import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceSchema, type Source } from "./source.js";

export type UpdateFlowSourceResponse = {
  /** The ARN of the flow that you updated. */
  flowArn?: string;
  source?: Source;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateFlowSourceResponseSchema: Schema<UpdateFlowSourceResponse> =
  s.object<UpdateFlowSourceResponse>(
    {
      flowArn: s.optional(s.string()),
      source: s.optional(s.lazy(() => sourceSchema)),
      _keysMap: {
        flowArn: "FlowArn",
        source: "Source",
      },
    },
    { additionalProperties: s.json() },
  );
