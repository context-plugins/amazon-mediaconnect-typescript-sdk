import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flowTransitEncryptionAwsMediaConnectOperationsApiSchema,
  type FlowTransitEncryptionAwsMediaConnectOperationsApi,
} from "./flow-transit-encryption-aws-media-connect-operations-api.js";

export type MediaConnectFlowRouterOutputConfiguration = {
  /** The ARN of the flow to connect to this router output. */
  flowArn?: string;
  /** The ARN of the flow source to connect to this router output. */
  flowSourceArn?: string;
  destinationTransitEncryption: FlowTransitEncryptionAwsMediaConnectOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaConnectFlowRouterOutputConfigurationSchema: Schema<MediaConnectFlowRouterOutputConfiguration> =
  s.object<MediaConnectFlowRouterOutputConfiguration>(
    {
      flowArn: s.optional(s.string()),
      flowSourceArn: s.optional(s.string()),
      destinationTransitEncryption: flowTransitEncryptionAwsMediaConnectOperationsApiSchema,
      _keysMap: {
        flowArn: "FlowArn",
        flowSourceArn: "FlowSourceArn",
        destinationTransitEncryption: "DestinationTransitEncryption",
      },
    },
    { additionalProperties: s.json() },
  );
