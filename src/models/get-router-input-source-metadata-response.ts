import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routerInputSourceMetadataDetailsSchema,
  type RouterInputSourceMetadataDetails,
} from "./router-input-source-metadata-details.js";

export type GetRouterInputSourceMetadataResponse = {
  /** The Amazon Resource Name (ARN) of the router input. */
  arn: string;
  /** The name of the router input. */
  name: string;
  sourceMetadataDetails: RouterInputSourceMetadataDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRouterInputSourceMetadataResponseSchema: Schema<GetRouterInputSourceMetadataResponse> =
  s.object<GetRouterInputSourceMetadataResponse>(
    {
      arn: s.string(),
      name: s.string(),
      sourceMetadataDetails: routerInputSourceMetadataDetailsSchema,
      _keysMap: {
        arn: "Arn",
        name: "Name",
        sourceMetadataDetails: "SourceMetadataDetails",
      },
    },
    { additionalProperties: s.json() },
  );
