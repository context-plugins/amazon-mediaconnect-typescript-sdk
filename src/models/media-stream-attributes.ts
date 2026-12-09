import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fmtpSchema, type Fmtp } from "./fmtp.js";

export type MediaStreamAttributes = {
  fmtp: Fmtp;
  /** The audio language, in a format that is recognized by the receiver. */
  lang?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaStreamAttributesSchema: Schema<MediaStreamAttributes> = s.object<MediaStreamAttributes>(
  {
    fmtp: fmtpSchema,
    lang: s.optional(s.string()),
    _keysMap: {
      fmtp: "Fmtp",
      lang: "Lang",
    },
  },
  { additionalProperties: s.json() },
);
