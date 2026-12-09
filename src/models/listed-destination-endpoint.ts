import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionStateSchema, type ConnectionState } from "./connection-state.js";
import { decryptionTypeSchema, type DecryptionType } from "./decryption-type.js";
import { destinationTypeSchema, type DestinationType } from "./destination-type.js";
import { lifecycleManagementSchema, type LifecycleManagement } from "./lifecycle-management.js";
import { registrationStateSchema, type RegistrationState } from "./registration-state.js";
import { resourceShareOwnershipSchema, type ResourceShareOwnership } from "./resource-share-ownership.js";
import { resourceShareStateSchema, type ResourceShareState } from "./resource-share-state.js";

export type ListedDestinationEndpoint = {
  /** The name of the destination endpoint. */
  name: string;
  /** The Amazon Resource Name (ARN) of the destination endpoint. */
  arn: string;
  /** The unique identifier of the destination endpoint. */
  id: string;
  /**
   * The type of the destination endpoint. Valid values include the following: STANDARD – A
   * destination endpoint that represents an external destination over a standard protocol, such as
   * RTP, RIST, or SRT. ROUTER_INPUT – A destination endpoint that represents a router input.
   */
  destinationType: DestinationType;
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
  /** The number of status messages for the destination endpoint. */
  messageCount: number;
  /**
   * Indicates whether this account owns the destination endpoint or consumes it from another
   * account through RAM.
   */
  resourceShareOwnership: ResourceShareOwnership;
  /** The sharing state of the destination endpoint. */
  resourceShareState: ResourceShareState;
  /**
   * The registration state of the destination endpoint. Valid values include the following:
   * REGISTERED – The destination endpoint is registered and ready to use. REGISTERING –
   * MediaConnect is registering the destination endpoint. DEREGISTERING – MediaConnect is
   * deregistering the destination endpoint. REGISTRATION_FAILED – MediaConnect couldn't register
   * the destination endpoint.
   */
  registrationState: RegistrationState;
  /**
   * The connection state of the destination endpoint. Valid values include the following: CONNECTED
   * – The destination endpoint is connected to a source endpoint. DISCONNECTED – The destination
   * endpoint isn't connected to a source endpoint. CONNECTING – The destination endpoint is
   * connecting to a source endpoint. DISCONNECTING – The destination endpoint is disconnecting from
   * a source endpoint.
   */
  connectionState: ConnectionState;
  /** The type of decryption used for the destination endpoint connection. */
  decryptionType?: DecryptionType;
  /**
   * The Amazon Resource Name (ARN) of the source endpoint that is connected to the destination
   * endpoint.
   */
  connectedSource?: string;
  /**
   * The Amazon Resource Name (ARN) of the resource that is associated with the destination
   * endpoint.
   */
  associatedResourceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listedDestinationEndpointSchema: Schema<ListedDestinationEndpoint> =
  s.object<ListedDestinationEndpoint>(
    {
      name: s.string(),
      arn: s.string(),
      id: s.string(),
      destinationType: destinationTypeSchema,
      regionName: s.string(),
      availabilityZone: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      createdAt: s.string(),
      updatedAt: s.string(),
      lifecycleManagement: lifecycleManagementSchema,
      messageCount: s.int(),
      resourceShareOwnership: resourceShareOwnershipSchema,
      resourceShareState: resourceShareStateSchema,
      registrationState: registrationStateSchema,
      connectionState: connectionStateSchema,
      decryptionType: s.optional(s.lazy(() => decryptionTypeSchema)),
      connectedSource: s.optional(s.string()),
      associatedResourceArn: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        arn: "Arn",
        id: "Id",
        destinationType: "DestinationType",
        regionName: "RegionName",
        availabilityZone: "AvailabilityZone",
        availabilityZoneId: "AvailabilityZoneId",
        createdAt: "CreatedAt",
        updatedAt: "UpdatedAt",
        lifecycleManagement: "LifecycleManagement",
        messageCount: "MessageCount",
        resourceShareOwnership: "ResourceShareOwnership",
        resourceShareState: "ResourceShareState",
        registrationState: "RegistrationState",
        connectionState: "ConnectionState",
        decryptionType: "DecryptionType",
        connectedSource: "ConnectedSource",
        associatedResourceArn: "AssociatedResourceArn",
      },
    },
    { additionalProperties: s.json() },
  );
