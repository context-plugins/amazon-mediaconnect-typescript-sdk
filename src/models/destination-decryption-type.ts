import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of decryption that the destination uses for the connection. */
export const DestinationDecryptionType = {
  SecretsManager: "SECRETS_MANAGER",
  Automatic: "AUTOMATIC",
} as const;
export type DestinationDecryptionType =
  | (typeof DestinationDecryptionType)[keyof typeof DestinationDecryptionType]
  | (string & {});

export const destinationDecryptionTypeSchema: EnumSchema<DestinationDecryptionType> =
  s.enumOf<DestinationDecryptionType>(DestinationDecryptionType);
