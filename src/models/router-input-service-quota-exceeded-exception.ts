import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RouterInputServiceQuotaExceededException = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerInputServiceQuotaExceededExceptionSchema: Schema<RouterInputServiceQuotaExceededException> =
  s.object<RouterInputServiceQuotaExceededException>(
    {
      message: s.string(),
      _keysMap: {
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
