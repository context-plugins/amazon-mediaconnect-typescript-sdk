import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MessageDetail = {
  /** The error code. */
  code: string;
  /**
   * The specific error message that MediaConnect returns to help you understand the reason that the
   * request did not succeed.
   */
  message: string;
  /** The name of the resource. */
  resourceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messageDetailSchema: Schema<MessageDetail> = s.object<MessageDetail>(
  {
    code: s.string(),
    message: s.string(),
    resourceName: s.optional(s.string()),
    _keysMap: {
      code: "Code",
      message: "Message",
      resourceName: "ResourceName",
    },
  },
  { additionalProperties: s.json() },
);
