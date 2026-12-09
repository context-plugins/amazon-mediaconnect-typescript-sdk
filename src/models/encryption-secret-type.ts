import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of secret used to encrypt the connection. Valid values include the following:
 * AES_128_KEY – A 128-bit AES encryption key. AES_192_KEY – A 192-bit AES encryption key.
 * AES_256_KEY – A 256-bit AES encryption key. SRT_PASSPHRASE – An SRT passphrase.
 */
export const EncryptionSecretType = {
  Aes128Key: "AES_128_KEY",
  Aes192Key: "AES_192_KEY",
  Aes256Key: "AES_256_KEY",
  SrtPassphrase: "SRT_PASSPHRASE",
} as const;
export type EncryptionSecretType =
  | (typeof EncryptionSecretType)[keyof typeof EncryptionSecretType]
  | (string & {});

export const encryptionSecretTypeSchema: EnumSchema<EncryptionSecretType> =
  s.enumOf<EncryptionSecretType>(EncryptionSecretType);
