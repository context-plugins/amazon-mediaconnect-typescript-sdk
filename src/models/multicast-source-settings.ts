import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MulticastSourceSettings = {
  /** The IP address of the source for source-specific multicast (SSM). */
  multicastSourceIp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multicastSourceSettingsSchema: Schema<MulticastSourceSettings> =
  s.object<MulticastSourceSettings>(
    {
      multicastSourceIp: s.optional(s.string()),
      _keysMap: {
        multicastSourceIp: "MulticastSourceIp",
      },
    },
    { additionalProperties: s.json() },
  );
