import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routerOutputSchema, type RouterOutput } from "./router-output.js";

export type CreateRouterOutputResponse = {
  routerOutput: RouterOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRouterOutputResponseSchema: Schema<CreateRouterOutputResponse> =
  s.object<CreateRouterOutputResponse>(
    {
      routerOutput: routerOutputSchema,
      _keysMap: {
        routerOutput: "RouterOutput",
      },
    },
    { additionalProperties: s.json() },
  );
