import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { offeringSchema, type Offering } from "./offering.js";

export type ListOfferingsResponse = {
  /**
   * The token that identifies the batch of results that you want to see. For example, you submit a
   * ListOfferings request with MaxResults set at 5. The service returns the first batch of results
   * (up to 5) and a NextToken value. To see the next batch of results, you can submit the
   * ListOfferings request a second time and specify the NextToken value.
   */
  nextToken?: string;
  /**
   * A list of offerings that are available to this account in the current Amazon Web Services
   * Region.
   */
  offerings?: Offering[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listOfferingsResponseSchema: Schema<ListOfferingsResponse> = s.object<ListOfferingsResponse>(
  {
    nextToken: s.optional(s.string()),
    offerings: s.optional(s.array(s.lazy(() => offeringSchema))),
    _keysMap: {
      nextToken: "NextToken",
      offerings: "Offerings",
    },
  },
  { additionalProperties: s.json() },
);
