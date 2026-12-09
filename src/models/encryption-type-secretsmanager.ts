import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of encryption used for the source endpoint connection. */
export const EncryptionTypeSecretsmanager = {
  SecretsManager: "SECRETS_MANAGER",
  Automatic: "AUTOMATIC",
} as const;
export type EncryptionTypeSecretsmanager =
  | (typeof EncryptionTypeSecretsmanager)[keyof typeof EncryptionTypeSecretsmanager]
  | (string & {});

export const encryptionTypeSecretsmanagerSchema: EnumSchema<EncryptionTypeSecretsmanager> =
  s.enumOf<EncryptionTypeSecretsmanager>(EncryptionTypeSecretsmanager);
