import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchGetRouterOutputErrorSchema,
  type BatchGetRouterOutputError,
} from "./batch-get-router-output-error.js";
import { routerOutputSchema, type RouterOutput } from "./router-output.js";

export type BatchGetRouterOutputResponse = {
  /** An array of router outputs that were successfully retrieved. */
  routerOutputs: RouterOutput[];
  /** An array of errors that occurred when retrieving the requested router outputs. */
  errors: BatchGetRouterOutputError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetRouterOutputResponseSchema: Schema<BatchGetRouterOutputResponse> =
  s.object<BatchGetRouterOutputResponse>(
    {
      routerOutputs: s.array(s.lazy(() => routerOutputSchema)),
      errors: s.array(s.lazy(() => batchGetRouterOutputErrorSchema)),
      _keysMap: {
        routerOutputs: "RouterOutputs",
        errors: "Errors",
      },
    },
    { additionalProperties: s.json() },
  );
