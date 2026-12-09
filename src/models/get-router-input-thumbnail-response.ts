import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routerInputThumbnailDetailsSchema,
  type RouterInputThumbnailDetails,
} from "./router-input-thumbnail-details.js";

export type GetRouterInputThumbnailResponse = {
  /** The ARN of the router input. */
  arn: string;
  /** The name of the router input. */
  name: string;
  thumbnailDetails: RouterInputThumbnailDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRouterInputThumbnailResponseSchema: Schema<GetRouterInputThumbnailResponse> =
  s.object<GetRouterInputThumbnailResponse>(
    {
      arn: s.string(),
      name: s.string(),
      thumbnailDetails: routerInputThumbnailDetailsSchema,
      _keysMap: {
        arn: "Arn",
        name: "Name",
        thumbnailDetails: "ThumbnailDetails",
      },
    },
    { additionalProperties: s.json() },
  );
