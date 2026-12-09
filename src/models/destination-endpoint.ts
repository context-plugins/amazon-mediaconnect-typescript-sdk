import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionStateSchema, type ConnectionState } from "./connection-state.js";
import { decryptionTypeSchema, type DecryptionType } from "./decryption-type.js";
import {
  destinationEndpointAssociatedResourceDetailsSchema,
  type DestinationEndpointAssociatedResourceDetails,
} from "./destination-endpoint-associated-resource-details.js";
import {
  destinationEndpointConfigurationSchema,
  type DestinationEndpointConfiguration,
} from "./destination-endpoint-configuration.js";
import {
  destinationEndpointConnectionDetailsSchema,
  type DestinationEndpointConnectionDetails,
} from "./destination-endpoint-connection-details.js";
import {
  destinationEndpointMessageSchema,
  type DestinationEndpointMessage,
} from "./destination-endpoint-message.js";
import { destinationTypeSchema, type DestinationType } from "./destination-type.js";
import {
  endpointEncryptionConfigurationSchema,
  type EndpointEncryptionConfiguration,
} from "./endpoint-encryption-configuration.js";
import { lifecycleManagementSchema, type LifecycleManagement } from "./lifecycle-management.js";
import { registrationStateSchema, type RegistrationState } from "./registration-state.js";
import { resourceShareDetailsSchema, type ResourceShareDetails } from "./resource-share-details.js";
import { resourceShareOwnershipSchema, type ResourceShareOwnership } from "./resource-share-ownership.js";

export type DestinationEndpoint = {
  /** The name of the destination endpoint. */
  name: string;
  /** The Amazon Resource Name (ARN) of the destination endpoint. */
  arn: string;
  /** The unique identifier of the destination endpoint. */
  id: string;
  /** The description of the destination endpoint. */
  description: string;
  /** The name of the Amazon Web Services Region in which the destination endpoint is located. */
  regionName: string;
  /** The Availability Zone in which the destination endpoint is located. */
  availabilityZone?: string;
  /** The ID of the Availability Zone in which the destination endpoint is located. */
  availabilityZoneId?: string;
  /** The date and time when the destination endpoint was created. */
  createdAt: string;
  /** The date and time when the destination endpoint was last updated. */
  updatedAt: string;
  /** The entity that manages the lifecycle of the destination endpoint. */
  lifecycleManagement: LifecycleManagement;
  /** The status messages for the destination endpoint. */
  messages: DestinationEndpointMessage[];
  /**
   * The type of the destination endpoint. Valid values include the following: STANDARD – A
   * destination endpoint that represents an external destination over a standard protocol, such as
   * RTP, RIST, or SRT. ROUTER_INPUT – A destination endpoint that represents a router input.
   */
  destinationType: DestinationType;
  /** Exactly one member is set. */
  configuration: DestinationEndpointConfiguration;
  /**
   * Indicates whether this account owns the destination endpoint or consumes it from another
   * account through RAM.
   */
  resourceShareOwnership: ResourceShareOwnership;
  /** Exactly one member is set. */
  resourceShareDetails: ResourceShareDetails;
  /**
   * The registration state of the destination endpoint. Valid values include the following:
   * REGISTERED – The destination endpoint is registered and ready to use. REGISTERING –
   * MediaConnect is registering the destination endpoint. DEREGISTERING – MediaConnect is
   * deregistering the destination endpoint. REGISTRATION_FAILED – MediaConnect couldn't register
   * the destination endpoint.
   */
  registrationState: RegistrationState;
  /** Exactly one member is set. */
  connectionDetails?: DestinationEndpointConnectionDetails;
  /**
   * The connection state of the destination endpoint. Valid values include the following: CONNECTED
   * – The destination endpoint is connected to a source endpoint. DISCONNECTED – The destination
   * endpoint isn't connected to a source endpoint. CONNECTING – The destination endpoint is
   * connecting to a source endpoint. DISCONNECTING – The destination endpoint is disconnecting from
   * a source endpoint.
   */
  connectionState: ConnectionState;
  /**
   * The Amazon Resource Name (ARN) of the source endpoint that is connected to the destination
   * endpoint.
   */
  connectedSource?: string;
  /** The type of decryption used for the destination endpoint connection. */
  decryptionType?: DecryptionType;
  /** Exactly one member is set. */
  decryptionConfiguration?: EndpointEncryptionConfiguration;
  /** Exactly one member is set. */
  associatedResourceDetails: DestinationEndpointAssociatedResourceDetails;
  /** The tags associated with the destination endpoint. Each tag is a key-value pair. */
  tags: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationEndpointSchema: Schema<DestinationEndpoint> = s.object<DestinationEndpoint>(
  {
    name: s.string(),
    arn: s.string(),
    id: s.string(),
    description: s.string(),
    regionName: s.string(),
    availabilityZone: s.optional(s.string()),
    availabilityZoneId: s.optional(s.string()),
    createdAt: s.string(),
    updatedAt: s.string(),
    lifecycleManagement: lifecycleManagementSchema,
    messages: s.array(s.lazy(() => destinationEndpointMessageSchema)),
    destinationType: destinationTypeSchema,
    configuration: destinationEndpointConfigurationSchema,
    resourceShareOwnership: resourceShareOwnershipSchema,
    resourceShareDetails: resourceShareDetailsSchema,
    registrationState: registrationStateSchema,
    connectionDetails: s.optional(s.lazy(() => destinationEndpointConnectionDetailsSchema)),
    connectionState: connectionStateSchema,
    connectedSource: s.optional(s.string()),
    decryptionType: s.optional(s.lazy(() => decryptionTypeSchema)),
    decryptionConfiguration: s.optional(s.lazy(() => endpointEncryptionConfigurationSchema)),
    associatedResourceDetails: destinationEndpointAssociatedResourceDetailsSchema,
    tags: s.record(s.string(), s.string()),
    _keysMap: {
      name: "Name",
      arn: "Arn",
      id: "Id",
      description: "Description",
      regionName: "RegionName",
      availabilityZone: "AvailabilityZone",
      availabilityZoneId: "AvailabilityZoneId",
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
      lifecycleManagement: "LifecycleManagement",
      messages: "Messages",
      destinationType: "DestinationType",
      configuration: "Configuration",
      resourceShareOwnership: "ResourceShareOwnership",
      resourceShareDetails: "ResourceShareDetails",
      registrationState: "RegistrationState",
      connectionDetails: "ConnectionDetails",
      connectionState: "ConnectionState",
      connectedSource: "ConnectedSource",
      decryptionType: "DecryptionType",
      decryptionConfiguration: "DecryptionConfiguration",
      associatedResourceDetails: "AssociatedResourceDetails",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
