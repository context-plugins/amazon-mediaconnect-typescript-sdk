import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EndpointEncryptionSecretConfiguration = {
  /**
   * The ARN of the Secrets Manager secret that holds the key or passphrase. The secret must be
   * encrypted with a customer managed Amazon Web Services KMS key that is enabled and symmetric; it
   * cannot use the Amazon Web Services managed key aws/secretsmanager. The secret must be in the
   * same Amazon Web Services account and Region as the endpoint.
   */
  secretArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const endpointEncryptionSecretConfigurationSchema: Schema<EndpointEncryptionSecretConfiguration> =
  s.object<EndpointEncryptionSecretConfiguration>(
    {
      secretArn: s.string(),
      _keysMap: {
        secretArn: "SecretArn",
      },
    },
    { additionalProperties: s.json() },
  );
