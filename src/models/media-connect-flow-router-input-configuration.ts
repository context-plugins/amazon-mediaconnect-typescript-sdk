import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flowTransitEncryptionAwsMediaConnectOperationsApiSchema,
  type FlowTransitEncryptionAwsMediaConnectOperationsApi,
} from "./flow-transit-encryption-aws-media-connect-operations-api.js";

export type MediaConnectFlowRouterInputConfiguration = {
  /** The ARN of the flow to connect to. */
  flowArn?: string;
  /** The ARN of the flow output to connect to this router input. */
  flowOutputArn?: string;
  sourceTransitDecryption: FlowTransitEncryptionAwsMediaConnectOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaConnectFlowRouterInputConfigurationSchema: Schema<MediaConnectFlowRouterInputConfiguration> =
  s.object<MediaConnectFlowRouterInputConfiguration>(
    {
      flowArn: s.optional(s.string()),
      flowOutputArn: s.optional(s.string()),
      sourceTransitDecryption: flowTransitEncryptionAwsMediaConnectOperationsApiSchema,
      _keysMap: {
        flowArn: "FlowArn",
        flowOutputArn: "FlowOutputArn",
        sourceTransitDecryption: "SourceTransitDecryption",
      },
    },
    { additionalProperties: s.json() },
  );
