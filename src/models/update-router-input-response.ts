import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routerInputSchema, type RouterInput } from "./router-input.js";

export type UpdateRouterInputResponse = {
  routerInput: RouterInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRouterInputResponseSchema: Schema<UpdateRouterInputResponse> =
  s.object<UpdateRouterInputResponse>(
    {
      routerInput: routerInputSchema,
      _keysMap: {
        routerInput: "RouterInput",
      },
    },
    { additionalProperties: s.json() },
  );
