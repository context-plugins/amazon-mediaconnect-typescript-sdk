import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Controls how MediaConnect generates timecodes for NDI output frames. If you don't specify this
 * field, MediaConnect leaves the value unchanged. EMBEDDED_TIMECODE - Preserves timecodes from the
 * input transport stream. The timecodes must be embedded in the video stream as SEI timing
 * messages. If no embedded timecode is detected, MediaConnect uses the UTC system time instead.
 * UTC_SYSTEM_TIME - Generates timecodes based on the system clock time when each frame is sent.
 */
export const NdiOutputTimecodeSourceV1FlowsOutputsRequest = {
  EmbeddedTimecode: "EMBEDDED_TIMECODE",
  UtcSystemTime: "UTC_SYSTEM_TIME",
} as const;
export type NdiOutputTimecodeSourceV1FlowsOutputsRequest =
  | (typeof NdiOutputTimecodeSourceV1FlowsOutputsRequest)[keyof typeof NdiOutputTimecodeSourceV1FlowsOutputsRequest]
  | (string & {});

export const ndiOutputTimecodeSourceV1FlowsOutputsRequestSchema: EnumSchema<NdiOutputTimecodeSourceV1FlowsOutputsRequest> =
  s.enumOf<NdiOutputTimecodeSourceV1FlowsOutputsRequest>(NdiOutputTimecodeSourceV1FlowsOutputsRequest);
