import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GrantFlowEntitlements420Exception = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const grantFlowEntitlements420ExceptionSchema: Schema<GrantFlowEntitlements420Exception> =
  s.object<GrantFlowEntitlements420Exception>(
    {
      message: s.string(),
      _keysMap: {
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
