import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RouterInputMessage = {
  /** The code associated with the router input message. */
  code: string;
  /** The message text associated with the router input message. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerInputMessageSchema: Schema<RouterInputMessage> = s.object<RouterInputMessage>(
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
