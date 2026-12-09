import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  consumedResourceShareDetailsSchema,
  type ConsumedResourceShareDetails,
} from "./consumed-resource-share-details.js";
import {
  ownedResourceShareDetailsSchema,
  type OwnedResourceShareDetails,
} from "./owned-resource-share-details.js";

/** Exactly one member is set. */
export type ResourceShareDetails = {
  owned?: OwnedResourceShareDetails;
  consumed?: ConsumedResourceShareDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceShareDetailsSchema: Schema<ResourceShareDetails> = s.object<ResourceShareDetails>(
  {
    owned: s.optional(s.lazy(() => ownedResourceShareDetailsSchema)),
    consumed: s.optional(s.lazy(() => consumedResourceShareDetailsSchema)),
    _keysMap: {
      owned: "Owned",
      consumed: "Consumed",
    },
  },
  { additionalProperties: s.json() },
);
