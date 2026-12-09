import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionSecretTypeSchema, type EncryptionSecretType } from "./encryption-secret-type.js";
import {
  endpointEncryptionSecretConfigurationSchema,
  type EndpointEncryptionSecretConfiguration,
} from "./endpoint-encryption-secret-configuration.js";

export type SecretsManagerEndpointEncryptionConfiguration = {
  /**
   * The type of secret used to encrypt the connection. Valid values include the following:
   * AES_128_KEY – A 128-bit AES encryption key. AES_192_KEY – A 192-bit AES encryption key.
   * AES_256_KEY – A 256-bit AES encryption key. SRT_PASSPHRASE – An SRT passphrase.
   */
  encryptionSecretType?: EncryptionSecretType;
  encryptionSecret: EndpointEncryptionSecretConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const secretsManagerEndpointEncryptionConfigurationSchema: Schema<SecretsManagerEndpointEncryptionConfiguration> =
  s.object<SecretsManagerEndpointEncryptionConfiguration>(
    {
      encryptionSecretType: s.optional(s.lazy(() => encryptionSecretTypeSchema)),
      encryptionSecret: endpointEncryptionSecretConfigurationSchema,
      _keysMap: {
        encryptionSecretType: "EncryptionSecretType",
        encryptionSecret: "EncryptionSecret",
      },
    },
    { additionalProperties: s.json() },
  );
