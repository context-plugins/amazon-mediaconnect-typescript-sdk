import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionTypeSchema, type EncryptionType } from "./encryption-type.js";
import {
  tlsEncryptionConfigurationSchema,
  type TlsEncryptionConfiguration,
} from "./tls-encryption-configuration.js";

export type TlsEncryption = {
  /** The type of TLS encryption to use for the connection. */
  encryptionType?: EncryptionType;
  /** Exactly one member is set. */
  encryptionConfiguration: TlsEncryptionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tlsEncryptionSchema: Schema<TlsEncryption> = s.object<TlsEncryption>(
  {
    encryptionType: s.optional(s.lazy(() => encryptionTypeSchema)),
    encryptionConfiguration: tlsEncryptionConfigurationSchema,
    _keysMap: {
      encryptionType: "EncryptionType",
      encryptionConfiguration: "EncryptionConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
