import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetRouterInputError = {
  /** The Amazon Resource Name (ARN) of the router input for which the error occurred. */
  arn: string;
  /** The error code associated with the error. */
  code: string;
  /** A message describing the error. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetRouterInputErrorSchema: Schema<BatchGetRouterInputError> =
  s.object<BatchGetRouterInputError>(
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
