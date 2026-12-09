import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  encryptionKeyTypeMediaLiveTransitEncryptionSchema,
  type EncryptionKeyTypeMediaLiveTransitEncryption,
} from "./encryption-key-type-media-live-transit-encryption.js";
import {
  mediaLiveTransitEncryptionKeyConfigurationSchema,
  type MediaLiveTransitEncryptionKeyConfiguration,
} from "./media-live-transit-encryption-key-configuration.js";

export type MediaLiveTransitEncryptionAwsMediaConnectRouteroutputApi = {
  /** The type of encryption key to use for MediaLive transit encryption. */
  encryptionKeyType?: EncryptionKeyTypeMediaLiveTransitEncryption;
  /** Exactly one member is set. */
  encryptionKeyConfiguration: MediaLiveTransitEncryptionKeyConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaLiveTransitEncryptionAwsMediaConnectRouteroutputApiSchema: Schema<MediaLiveTransitEncryptionAwsMediaConnectRouteroutputApi> =
  s.object<MediaLiveTransitEncryptionAwsMediaConnectRouteroutputApi>(
    {
      encryptionKeyType: s.optional(s.lazy(() => encryptionKeyTypeMediaLiveTransitEncryptionSchema)),
      encryptionKeyConfiguration: mediaLiveTransitEncryptionKeyConfigurationSchema,
      _keysMap: {
        encryptionKeyType: "EncryptionKeyType",
        encryptionKeyConfiguration: "EncryptionKeyConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
