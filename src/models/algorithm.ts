import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256). */
export const Algorithm = {
  Aes128: "aes128",
  Aes192: "aes192",
  Aes256: "aes256",
} as const;
export type Algorithm = (typeof Algorithm)[keyof typeof Algorithm] | (string & {});

export const algorithmSchema: EnumSchema<Algorithm> = s.enumOf<Algorithm>(Algorithm);
