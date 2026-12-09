import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  endpointEncryptionConfigurationSchema,
  type EndpointEncryptionConfiguration,
} from "./endpoint-encryption-configuration.js";
import {
  endpointLifecycleManagementSchema,
  type EndpointLifecycleManagement,
} from "./endpoint-lifecycle-management.js";
import {
  sourceTransitDecryptionTypeSchema,
  type SourceTransitDecryptionType,
} from "./source-transit-decryption-type.js";

export type DestinationEndpointRouterInputConfiguration = {
  /**
   * The entity that manages the lifecycle of the associated destination endpoint. Valid values
   * include the following: MANAGED – MediaConnect manages the lifecycle of the associated
   * destination endpoint. UNMANAGED – You manage the lifecycle of the associated destination
   * endpoint.
   */
  endpointLifecycleManagement: EndpointLifecycleManagement;
  /**
   * The type of transit decryption applied to the source content that this router input receives.
   * Valid values include the following: SECRETS_MANAGER – The decryption key or passphrase is
   * stored in Secrets Manager. AUTOMATIC – MediaConnect determines the decryption key when the
   * endpoint connects.
   */
  sourceTransitDecryptionType?: SourceTransitDecryptionType;
  /** Exactly one member is set. */
  sourceTransitDecryption: EndpointEncryptionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationEndpointRouterInputConfigurationSchema: Schema<DestinationEndpointRouterInputConfiguration> =
  s.object<DestinationEndpointRouterInputConfiguration>(
    {
      endpointLifecycleManagement: endpointLifecycleManagementSchema,
      sourceTransitDecryptionType: s.optional(s.lazy(() => sourceTransitDecryptionTypeSchema)),
      sourceTransitDecryption: endpointEncryptionConfigurationSchema,
      _keysMap: {
        endpointLifecycleManagement: "EndpointLifecycleManagement",
        sourceTransitDecryptionType: "SourceTransitDecryptionType",
        sourceTransitDecryption: "SourceTransitDecryption",
      },
    },
    { additionalProperties: s.json() },
  );
