import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateFlow420Exception = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFlow420ExceptionSchema: Schema<CreateFlow420Exception> = s.object<CreateFlow420Exception>(
  {
    message: s.string(),
    _keysMap: {
      message: "Message",
    },
  },
  { additionalProperties: s.json() },
);
