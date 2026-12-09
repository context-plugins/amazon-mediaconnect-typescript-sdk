import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listedFlowSchema, type ListedFlow } from "./listed-flow.js";

export type ListFlowsResponse = {
  /** A list of flow summaries. */
  flows?: ListedFlow[];
  /**
   * The token that identifies the batch of results that you want to see. For example, you submit a
   * ListFlows request with MaxResults set at 5. The service returns the first batch of results (up
   * to 5) and a NextToken value. To see the next batch of results, you can submit the ListFlows
   * request a second time and specify the NextToken value.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFlowsResponseSchema: Schema<ListFlowsResponse> = s.object<ListFlowsResponse>(
  {
    flows: s.optional(s.array(s.lazy(() => listedFlowSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      flows: "Flows",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
