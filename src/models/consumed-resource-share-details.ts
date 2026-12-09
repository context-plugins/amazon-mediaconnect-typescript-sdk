import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConsumedResourceShareDetails = {
  /** The ID of the Amazon Web Services account that owns the shared endpoint. */
  ownerAccountId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const consumedResourceShareDetailsSchema: Schema<ConsumedResourceShareDetails> =
  s.object<ConsumedResourceShareDetails>(
    {
      ownerAccountId: s.string(),
      _keysMap: {
        ownerAccountId: "OwnerAccountId",
      },
    },
    { additionalProperties: s.json() },
  );
