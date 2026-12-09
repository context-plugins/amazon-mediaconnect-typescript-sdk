import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  secretsManagerEncryptionKeyConfigurationSchema,
  type SecretsManagerEncryptionKeyConfiguration,
} from "./secrets-manager-encryption-key-configuration.js";

export type SrtEncryptionConfiguration = {
  encryptionKey: SecretsManagerEncryptionKeyConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const srtEncryptionConfigurationSchema: Schema<SrtEncryptionConfiguration> =
  s.object<SrtEncryptionConfiguration>(
    {
      encryptionKey: secretsManagerEncryptionKeyConfigurationSchema,
      _keysMap: {
        encryptionKey: "EncryptionKey",
      },
    },
    { additionalProperties: s.json() },
  );
