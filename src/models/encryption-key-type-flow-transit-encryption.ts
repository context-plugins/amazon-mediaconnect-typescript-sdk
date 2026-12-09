import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of encryption key to use for flow transit encryption. */
export const EncryptionKeyTypeFlowTransitEncryption = {
  SecretsManager: "SECRETS_MANAGER",
  Automatic: "AUTOMATIC",
} as const;
export type EncryptionKeyTypeFlowTransitEncryption =
  | (typeof EncryptionKeyTypeFlowTransitEncryption)[keyof typeof EncryptionKeyTypeFlowTransitEncryption]
  | (string & {});

export const encryptionKeyTypeFlowTransitEncryptionSchema: EnumSchema<EncryptionKeyTypeFlowTransitEncryption> =
  s.enumOf<EncryptionKeyTypeFlowTransitEncryption>(EncryptionKeyTypeFlowTransitEncryption);
