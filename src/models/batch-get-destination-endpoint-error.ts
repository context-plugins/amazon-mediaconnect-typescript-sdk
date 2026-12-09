import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetDestinationEndpointError = {
  /**
   * The Amazon Resource Name (ARN) of the destination endpoint that MediaConnect couldn't retrieve.
   */
  arn: string;
  /** The error code. */
  code: string;
  /** A description of the error. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetDestinationEndpointErrorSchema: Schema<BatchGetDestinationEndpointError> =
  s.object<BatchGetDestinationEndpointError>(
    {
      arn: s.string(),
      code: s.string(),
      message: s.string(),
      _keysMap: {
        arn: "Arn",
        code: "Code",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
