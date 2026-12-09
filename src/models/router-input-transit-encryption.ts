import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  encryptionKeyTypeRouterInputTransitEncryptionSchema,
  type EncryptionKeyTypeRouterInputTransitEncryption,
} from "./encryption-key-type-router-input-transit-encryption.js";
import {
  routerInputTransitEncryptionKeyConfigurationSchema,
  type RouterInputTransitEncryptionKeyConfiguration,
} from "./router-input-transit-encryption-key-configuration.js";

export type RouterInputTransitEncryption = {
  /** Specifies the type of encryption key to use for transit encryption. */
  encryptionKeyType?: EncryptionKeyTypeRouterInputTransitEncryption;
  /** Exactly one member is set. */
  encryptionKeyConfiguration: RouterInputTransitEncryptionKeyConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerInputTransitEncryptionSchema: Schema<RouterInputTransitEncryption> =
  s.object<RouterInputTransitEncryption>(
    {
      encryptionKeyType: s.optional(s.lazy(() => encryptionKeyTypeRouterInputTransitEncryptionSchema)),
      encryptionKeyConfiguration: routerInputTransitEncryptionKeyConfigurationSchema,
      _keysMap: {
        encryptionKeyType: "EncryptionKeyType",
        encryptionKeyConfiguration: "EncryptionKeyConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
