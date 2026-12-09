import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { shareStateSchema, type ShareState } from "./share-state.js";

export type OwnedResourceShareDetails = {
  /**
   * The sharing state of the endpoint. Valid values include the following: SHARED – The endpoint is
   * shared with one or more accounts. UNSHARED – The endpoint is not shared with other accounts.
   */
  shareState: ShareState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ownedResourceShareDetailsSchema: Schema<OwnedResourceShareDetails> =
  s.object<OwnedResourceShareDetails>(
    {
      shareState: shareStateSchema,
      _keysMap: {
        shareState: "ShareState",
      },
    },
    { additionalProperties: s.json() },
  );
