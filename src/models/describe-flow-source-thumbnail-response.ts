import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { thumbnailDetailsSchema, type ThumbnailDetails } from "./thumbnail-details.js";

export type DescribeFlowSourceThumbnailResponse = {
  thumbnailDetails?: ThumbnailDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFlowSourceThumbnailResponseSchema: Schema<DescribeFlowSourceThumbnailResponse> =
  s.object<DescribeFlowSourceThumbnailResponse>(
    {
      thumbnailDetails: s.optional(s.lazy(() => thumbnailDetailsSchema)),
      _keysMap: {
        thumbnailDetails: "ThumbnailDetails",
      },
    },
    { additionalProperties: s.json() },
  );
