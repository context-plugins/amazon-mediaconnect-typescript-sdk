import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listedRouterOutputSchema, type ListedRouterOutput } from "./listed-router-output.js";

export type ListRouterOutputsResponse = {
  /** The summary information for the retrieved router outputs. */
  routerOutputs: ListedRouterOutput[];
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRouterOutputsResponseSchema: Schema<ListRouterOutputsResponse> =
  s.object<ListRouterOutputsResponse>(
    {
      routerOutputs: s.array(s.lazy(() => listedRouterOutputSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        routerOutputs: "RouterOutputs",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
