import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetRouterOutputError = {
  /** The Amazon Resource Name (ARN) of the router output for which the error occurred. */
  arn: string;
  /** The error code associated with the error. */
  code: string;
  /** A message describing the error. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetRouterOutputErrorSchema: Schema<BatchGetRouterOutputError> =
  s.object<BatchGetRouterOutputError>(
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
