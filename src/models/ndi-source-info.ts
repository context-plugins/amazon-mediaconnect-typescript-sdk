import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NdiSourceInfo = {
  /** The name of the upstream NDI sender. */
  sourceName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ndiSourceInfoSchema: Schema<NdiSourceInfo> = s.object<NdiSourceInfo>(
  {
    sourceName: s.string(),
    _keysMap: {
      sourceName: "SourceName",
    },
  },
  { additionalProperties: s.json() },
);
