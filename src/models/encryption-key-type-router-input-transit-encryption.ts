import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the type of encryption key to use for transit encryption. */
export const EncryptionKeyTypeRouterInputTransitEncryption = {
  SecretsManager: "SECRETS_MANAGER",
  Automatic: "AUTOMATIC",
} as const;
export type EncryptionKeyTypeRouterInputTransitEncryption =
  | (typeof EncryptionKeyTypeRouterInputTransitEncryption)[keyof typeof EncryptionKeyTypeRouterInputTransitEncryption]
  | (string & {});

export const encryptionKeyTypeRouterInputTransitEncryptionSchema: EnumSchema<EncryptionKeyTypeRouterInputTransitEncryption> =
  s.enumOf<EncryptionKeyTypeRouterInputTransitEncryption>(EncryptionKeyTypeRouterInputTransitEncryption);
