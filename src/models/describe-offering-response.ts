import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { offeringSchema, type Offering } from "./offering.js";

export type DescribeOfferingResponse = {
  offering?: Offering;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeOfferingResponseSchema: Schema<DescribeOfferingResponse> =
  s.object<DescribeOfferingResponse>(
    {
      offering: s.optional(s.lazy(() => offeringSchema)),
      _keysMap: {
        offering: "Offering",
      },
    },
    { additionalProperties: s.json() },
  );
