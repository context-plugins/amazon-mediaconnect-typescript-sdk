import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of transit decryption applied to the source content that this router input receives.
 * Valid values include the following: SECRETS_MANAGER – The decryption key or passphrase is stored
 * in Secrets Manager. AUTOMATIC – MediaConnect determines the decryption key when the endpoint
 * connects.
 */
export const SourceTransitDecryptionType = {
  SecretsManager: "SECRETS_MANAGER",
  Automatic: "AUTOMATIC",
} as const;
export type SourceTransitDecryptionType =
  | (typeof SourceTransitDecryptionType)[keyof typeof SourceTransitDecryptionType]
  | (string & {});

export const sourceTransitDecryptionTypeSchema: EnumSchema<SourceTransitDecryptionType> =
  s.enumOf<SourceTransitDecryptionType>(SourceTransitDecryptionType);
