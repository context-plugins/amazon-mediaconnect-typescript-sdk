import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of encryption that the source uses for the connection. */
export const SourceEncryptionType = {
  SecretsManager: "SECRETS_MANAGER",
  Automatic: "AUTOMATIC",
} as const;
export type SourceEncryptionType =
  | (typeof SourceEncryptionType)[keyof typeof SourceEncryptionType]
  | (string & {});

export const sourceEncryptionTypeSchema: EnumSchema<SourceEncryptionType> =
  s.enumOf<SourceEncryptionType>(SourceEncryptionType);
