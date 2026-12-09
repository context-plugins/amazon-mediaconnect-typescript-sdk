import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  secretsManagerEndpointEncryptionConfigurationSchema,
  type SecretsManagerEndpointEncryptionConfiguration,
} from "./secrets-manager-endpoint-encryption-configuration.js";

/** Exactly one member is set. */
export type EndpointEncryptionConfiguration = {
  secretsManager?: SecretsManagerEndpointEncryptionConfiguration;
  automatic?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const endpointEncryptionConfigurationSchema: Schema<EndpointEncryptionConfiguration> =
  s.object<EndpointEncryptionConfiguration>(
    {
      secretsManager: s.optional(s.lazy(() => secretsManagerEndpointEncryptionConfigurationSchema)),
      automatic: s.optional(s.record(s.string(), s.unknown())),
      _keysMap: {
        secretsManager: "SecretsManager",
        automatic: "Automatic",
      },
    },
    { additionalProperties: s.json() },
  );
