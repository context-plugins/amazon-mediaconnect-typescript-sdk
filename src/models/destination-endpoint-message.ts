import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DestinationEndpointMessage = {
  /** The message code. */
  code: string;
  /** The message text. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationEndpointMessageSchema: Schema<DestinationEndpointMessage> =
  s.object<DestinationEndpointMessage>(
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
