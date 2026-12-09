import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  encryptionKeyTypeAwsMediaConnectOperationsApiSchema,
  type EncryptionKeyTypeAwsMediaConnectOperationsApi,
} from "./encryption-key-type-aws-media-connect-operations-api.js";
import {
  mediaLiveTransitEncryptionKeyConfigurationSchema,
  type MediaLiveTransitEncryptionKeyConfiguration,
} from "./media-live-transit-encryption-key-configuration.js";

export type MediaLiveTransitEncryption = {
  /** The type of encryption key to use for MediaLive transit encryption. */
  encryptionKeyType?: EncryptionKeyTypeAwsMediaConnectOperationsApi;
  /** Exactly one member is set. */
  encryptionKeyConfiguration: MediaLiveTransitEncryptionKeyConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaLiveTransitEncryptionSchema: Schema<MediaLiveTransitEncryption> =
  s.object<MediaLiveTransitEncryption>(
    {
      encryptionKeyType: s.optional(s.lazy(() => encryptionKeyTypeAwsMediaConnectOperationsApiSchema)),
      encryptionKeyConfiguration: mediaLiveTransitEncryptionKeyConfigurationSchema,
      _keysMap: {
        encryptionKeyType: "EncryptionKeyType",
        encryptionKeyConfiguration: "EncryptionKeyConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
