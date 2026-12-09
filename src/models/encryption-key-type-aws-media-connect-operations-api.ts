import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of encryption key to use for MediaLive transit encryption. */
export const EncryptionKeyTypeAwsMediaConnectOperationsApi = {
  SecretsManager: "SECRETS_MANAGER",
  Automatic: "AUTOMATIC",
} as const;
export type EncryptionKeyTypeAwsMediaConnectOperationsApi =
  | (typeof EncryptionKeyTypeAwsMediaConnectOperationsApi)[keyof typeof EncryptionKeyTypeAwsMediaConnectOperationsApi]
  | (string & {});

export const encryptionKeyTypeAwsMediaConnectOperationsApiSchema: EnumSchema<EncryptionKeyTypeAwsMediaConnectOperationsApi> =
  s.enumOf<EncryptionKeyTypeAwsMediaConnectOperationsApi>(EncryptionKeyTypeAwsMediaConnectOperationsApi);
