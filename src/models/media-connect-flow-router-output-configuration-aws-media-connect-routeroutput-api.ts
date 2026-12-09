import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowTransitEncryptionSchema, type FlowTransitEncryption } from "./flow-transit-encryption.js";

export type MediaConnectFlowRouterOutputConfigurationAwsMediaConnectRouteroutputApi = {
  /** The ARN of the flow to connect to this router output. */
  flowArn?: string;
  /** The ARN of the flow source to connect to this router output. */
  flowSourceArn?: string;
  destinationTransitEncryption: FlowTransitEncryption;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaConnectFlowRouterOutputConfigurationAwsMediaConnectRouteroutputApiSchema: Schema<MediaConnectFlowRouterOutputConfigurationAwsMediaConnectRouteroutputApi> =
  s.object<MediaConnectFlowRouterOutputConfigurationAwsMediaConnectRouteroutputApi>(
    {
      flowArn: s.optional(s.string()),
      flowSourceArn: s.optional(s.string()),
      destinationTransitEncryption: flowTransitEncryptionSchema,
      _keysMap: {
        flowArn: "FlowArn",
        flowSourceArn: "FlowSourceArn",
        destinationTransitEncryption: "DestinationTransitEncryption",
      },
    },
    { additionalProperties: s.json() },
  );
