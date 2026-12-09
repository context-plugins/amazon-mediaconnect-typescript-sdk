import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of encryption key to use for MediaLive transit encryption. */
export const EncryptionKeyTypeMediaLiveTransitEncryption = {
  SecretsManager: "SECRETS_MANAGER",
  Automatic: "AUTOMATIC",
} as const;
export type EncryptionKeyTypeMediaLiveTransitEncryption =
  | (typeof EncryptionKeyTypeMediaLiveTransitEncryption)[keyof typeof EncryptionKeyTypeMediaLiveTransitEncryption]
  | (string & {});

export const encryptionKeyTypeMediaLiveTransitEncryptionSchema: EnumSchema<EncryptionKeyTypeMediaLiveTransitEncryption> =
  s.enumOf<EncryptionKeyTypeMediaLiveTransitEncryption>(EncryptionKeyTypeMediaLiveTransitEncryption);
