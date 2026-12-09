import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetRouterNetworkInterfaceError = {
  /**
   * The Amazon Resource Name (ARN) of the router network interface for which the error occurred.
   */
  arn: string;
  /** The error code associated with the error. */
  code: string;
  /** A message describing the error. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetRouterNetworkInterfaceErrorSchema: Schema<BatchGetRouterNetworkInterfaceError> =
  s.object<BatchGetRouterNetworkInterfaceError>(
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
