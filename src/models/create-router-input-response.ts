import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routerInputSchema, type RouterInput } from "./router-input.js";

export type CreateRouterInputResponse = {
  routerInput: RouterInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRouterInputResponseSchema: Schema<CreateRouterInputResponse> =
  s.object<CreateRouterInputResponse>(
    {
      routerInput: routerInputSchema,
      _keysMap: {
        routerInput: "RouterInput",
      },
    },
    { additionalProperties: s.json() },
  );
