import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Messages = {
  /** A list of errors that might have been generated from processes on this flow. */
  errors: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messagesSchema: Schema<Messages> = s.object<Messages>(
  {
    errors: s.array(s.string()),
    _keysMap: {
      errors: "Errors",
    },
  },
  { additionalProperties: s.json() },
);
