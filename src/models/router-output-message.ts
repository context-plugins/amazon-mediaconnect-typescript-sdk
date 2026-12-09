import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RouterOutputMessage = {
  /** The code associated with the router output message. */
  code: string;
  /** The message text associated with the router output message. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerOutputMessageSchema: Schema<RouterOutputMessage> = s.object<RouterOutputMessage>(
  {
    code: s.string(),
    message: s.string(),
    _keysMap: {
      code: "Code",
      message: "Message",
    },
  },
  { additionalProperties: s.json() },
);
