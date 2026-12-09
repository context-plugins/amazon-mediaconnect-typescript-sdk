import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type TlsEncryptionConfiguration = {
  public?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tlsEncryptionConfigurationSchema: Schema<TlsEncryptionConfiguration> =
  s.object<TlsEncryptionConfiguration>(
    {
      public: s.optional(s.record(s.string(), s.unknown())),
      _keysMap: {
        public: "Public",
      },
    },
    { additionalProperties: s.json() },
  );
