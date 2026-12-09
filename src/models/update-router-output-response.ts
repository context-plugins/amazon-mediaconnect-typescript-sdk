import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routerOutputSchema, type RouterOutput } from "./router-output.js";

export type UpdateRouterOutputResponse = {
  routerOutput: RouterOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRouterOutputResponseSchema: Schema<UpdateRouterOutputResponse> =
  s.object<UpdateRouterOutputResponse>(
    {
      routerOutput: routerOutputSchema,
      _keysMap: {
        routerOutput: "RouterOutput",
      },
    },
    { additionalProperties: s.json() },
  );
