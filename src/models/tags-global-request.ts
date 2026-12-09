import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TagsGlobalRequest = {
  /** A map of tag keys and values to add to the global resource. */
  tags: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagsGlobalRequestSchema: Schema<TagsGlobalRequest> = s.object<TagsGlobalRequest>(
  {
    tags: s.record(s.string(), s.string()),
    _keysMap: {
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
