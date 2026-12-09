import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageDetailSchema, type MessageDetail } from "./message-detail.js";
import { ndiSourceMetadataInfoSchema, type NdiSourceMetadataInfo } from "./ndi-source-metadata-info.js";
import { transportMediaInfoSchema, type TransportMediaInfo } from "./transport-media-info.js";

export type DescribeFlowSourceMetadataResponse = {
  /** The ARN of the flow that DescribeFlowSourceMetadata was performed on. */
  flowArn?: string;
  /** Provides a status code and message regarding issues found with the flow source metadata. */
  messages?: MessageDetail[];
  /** The timestamp of the most recent change in metadata for this flow’s source. */
  timestamp?: string;
  transportMediaInfo?: TransportMediaInfo;
  ndiInfo?: NdiSourceMetadataInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFlowSourceMetadataResponseSchema: Schema<DescribeFlowSourceMetadataResponse> =
  s.object<DescribeFlowSourceMetadataResponse>(
    {
      flowArn: s.optional(s.string()),
      messages: s.optional(s.array(s.lazy(() => messageDetailSchema))),
      timestamp: s.optional(s.string()),
      transportMediaInfo: s.optional(s.lazy(() => transportMediaInfoSchema)),
      ndiInfo: s.optional(s.lazy(() => ndiSourceMetadataInfoSchema)),
      _keysMap: {
        flowArn: "FlowArn",
        messages: "Messages",
        timestamp: "Timestamp",
        transportMediaInfo: "TransportMediaInfo",
        ndiInfo: "NdiInfo",
      },
    },
    { additionalProperties: s.json() },
  );
