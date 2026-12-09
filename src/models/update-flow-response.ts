import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowSchema, type Flow } from "./flow.js";

export type UpdateFlowResponse = {
  flow?: Flow;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateFlowResponseSchema: Schema<UpdateFlowResponse> = s.object<UpdateFlowResponse>(
  {
    flow: s.optional(s.lazy(() => flowSchema)),
    _keysMap: {
      flow: "Flow",
    },
  },
  { additionalProperties: s.json() },
);
