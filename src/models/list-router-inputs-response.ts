import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listedRouterInputSchema, type ListedRouterInput } from "./listed-router-input.js";

export type ListRouterInputsResponse = {
  /** The summary information for the retrieved router inputs. */
  routerInputs: ListedRouterInput[];
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRouterInputsResponseSchema: Schema<ListRouterInputsResponse> =
  s.object<ListRouterInputsResponse>(
    {
      routerInputs: s.array(s.lazy(() => listedRouterInputSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        routerInputs: "RouterInputs",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
