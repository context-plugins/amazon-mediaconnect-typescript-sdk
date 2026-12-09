import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of decryption used for the destination endpoint connection. */
export const DecryptionType = {
  SecretsManager: "SECRETS_MANAGER",
  Automatic: "AUTOMATIC",
} as const;
export type DecryptionType = (typeof DecryptionType)[keyof typeof DecryptionType] | (string & {});

export const decryptionTypeSchema: EnumSchema<DecryptionType> = s.enumOf<DecryptionType>(DecryptionType);
