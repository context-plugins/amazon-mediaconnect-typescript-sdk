import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchGetRouterInputErrorSchema,
  type BatchGetRouterInputError,
} from "./batch-get-router-input-error.js";
import { routerInputSchema, type RouterInput } from "./router-input.js";

export type BatchGetRouterInputResponse = {
  /** An array of router inputs that were successfully retrieved. */
  routerInputs: RouterInput[];
  /** An array of errors that occurred when retrieving the requested router inputs. */
  errors: BatchGetRouterInputError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetRouterInputResponseSchema: Schema<BatchGetRouterInputResponse> =
  s.object<BatchGetRouterInputResponse>(
    {
      routerInputs: s.array(s.lazy(() => routerInputSchema)),
      errors: s.array(s.lazy(() => batchGetRouterInputErrorSchema)),
      _keysMap: {
        routerInputs: "RouterInputs",
        errors: "Errors",
      },
    },
    { additionalProperties: s.json() },
  );
