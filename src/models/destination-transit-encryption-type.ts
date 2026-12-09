import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of transit encryption applied to the destination content that this router output sends.
 * Valid values include the following: SECRETS_MANAGER – The encryption key or passphrase is stored
 * in Secrets Manager. AUTOMATIC – MediaConnect determines the encryption key when the endpoint
 * connects.
 */
export const DestinationTransitEncryptionType = {
  SecretsManager: "SECRETS_MANAGER",
  Automatic: "AUTOMATIC",
} as const;
export type DestinationTransitEncryptionType =
  | (typeof DestinationTransitEncryptionType)[keyof typeof DestinationTransitEncryptionType]
  | (string & {});

export const destinationTransitEncryptionTypeSchema: EnumSchema<DestinationTransitEncryptionType> =
  s.enumOf<DestinationTransitEncryptionType>(DestinationTransitEncryptionType);
