import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  secretsManagerEncryptionKeyConfigurationSchema,
  type SecretsManagerEncryptionKeyConfiguration,
} from "./secrets-manager-encryption-key-configuration.js";

/** Exactly one member is set. */
export type RouterInputTransitEncryptionKeyConfiguration = {
  secretsManager?: SecretsManagerEncryptionKeyConfiguration;
  automatic?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerInputTransitEncryptionKeyConfigurationSchema: Schema<RouterInputTransitEncryptionKeyConfiguration> =
  s.object<RouterInputTransitEncryptionKeyConfiguration>(
    {
      secretsManager: s.optional(s.lazy(() => secretsManagerEncryptionKeyConfigurationSchema)),
      automatic: s.optional(s.record(s.string(), s.unknown())),
      _keysMap: {
        secretsManager: "SecretsManager",
        automatic: "Automatic",
      },
    },
    { additionalProperties: s.json() },
  );
