import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecretsManagerEncryptionKeyConfiguration = {
  /** The ARN of the Secrets Manager secret used for transit encryption. */
  secretArn: string;
  /** The ARN of the IAM role assumed by MediaConnect to access the Secrets Manager secret. */
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const secretsManagerEncryptionKeyConfigurationSchema: Schema<SecretsManagerEncryptionKeyConfiguration> =
  s.object<SecretsManagerEncryptionKeyConfiguration>(
    {
      secretArn: s.string(),
      roleArn: s.string(),
      _keysMap: {
        secretArn: "SecretArn",
        roleArn: "RoleArn",
      },
    },
    { additionalProperties: s.json() },
  );
