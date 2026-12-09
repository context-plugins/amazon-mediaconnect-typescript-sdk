import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the source endpoint. Valid values include the following: STANDARD – A source endpoint
 * that represents an external source over a standard protocol, such as RTP, RIST, or SRT.
 * ROUTER_OUTPUT – A source endpoint that represents a router output.
 */
export const SourceTypeAwsMediaConnectOperationsApi = {
  Standard: "STANDARD",
  RouterOutput: "ROUTER_OUTPUT",
} as const;
export type SourceTypeAwsMediaConnectOperationsApi =
  | (typeof SourceTypeAwsMediaConnectOperationsApi)[keyof typeof SourceTypeAwsMediaConnectOperationsApi]
  | (string & {});

export const sourceTypeAwsMediaConnectOperationsApiSchema: EnumSchema<SourceTypeAwsMediaConnectOperationsApi> =
  s.enumOf<SourceTypeAwsMediaConnectOperationsApi>(SourceTypeAwsMediaConnectOperationsApi);
