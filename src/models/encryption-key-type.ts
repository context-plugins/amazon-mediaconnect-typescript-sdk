import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of encryption key to use for flow transit encryption. */
export const EncryptionKeyType = {
  SecretsManager: "SECRETS_MANAGER",
  Automatic: "AUTOMATIC",
} as const;
export type EncryptionKeyType = (typeof EncryptionKeyType)[keyof typeof EncryptionKeyType] | (string & {});

export const encryptionKeyTypeSchema: EnumSchema<EncryptionKeyType> =
  s.enumOf<EncryptionKeyType>(EncryptionKeyType);
