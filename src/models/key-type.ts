import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of key that is used for the encryption. If no keyType is provided, the service will use
 * the default setting (static-key).
 */
export const KeyType = {
  Speke: "speke",
  StaticKey: "static-key",
  SrtPassword: "srt-password",
} as const;
export type KeyType = (typeof KeyType)[keyof typeof KeyType] | (string & {});

export const keyTypeSchema: EnumSchema<KeyType> = s.enumOf<KeyType>(KeyType);
