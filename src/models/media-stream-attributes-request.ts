import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fmtpRequestSchema, type FmtpRequest } from "./fmtp-request.js";

export type MediaStreamAttributesRequest = {
  fmtp?: FmtpRequest;
  /** The audio language, in a format that is recognized by the receiver. */
  lang?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaStreamAttributesRequestSchema: Schema<MediaStreamAttributesRequest> =
  s.object<MediaStreamAttributesRequest>(
    {
      fmtp: s.optional(s.lazy(() => fmtpRequestSchema)),
      lang: s.optional(s.string()),
      _keysMap: {
        fmtp: "Fmtp",
        lang: "Lang",
      },
    },
    { additionalProperties: s.json() },
  );
