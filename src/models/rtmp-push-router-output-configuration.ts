import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tlsEncryptionSchema, type TlsEncryption } from "./tls-encryption.js";

export type RtmpPushRouterOutputConfiguration = {
  /**
   * The IP address or hostname of the destination RTMP server that the router output pushes the
   * stream to. Provide only the server address; specify the application and stream names
   * separately.
   */
  destinationAddress: string;
  /**
   * The TCP port on the destination RTMP server. For RTMP, valid values range from 1024 to 65535.
   * For RTMPS (RTMP over TLS), valid values are 443 or 1024 to 65535. RTMP typically uses port
   * 1935, and RTMPS typically uses port 443.
   */
  destinationPort: number;
  /**
   * The name of the RTMP application on the destination server. Together with the stream name, the
   * application name forms the RTMP URL path, in the pattern
   * rtmp://destinationAddress/applicationName/streamName.
   */
  applicationName: string;
  /**
   * The name of the RTMP stream that the output publishes to the destination application. The
   * stream name forms the final segment of the RTMP URL path.
   */
  streamName: string;
  tlsEncryption?: TlsEncryption;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rtmpPushRouterOutputConfigurationSchema: Schema<RtmpPushRouterOutputConfiguration> =
  s.object<RtmpPushRouterOutputConfiguration>(
    {
      destinationAddress: s.string(),
      destinationPort: s.int(),
      applicationName: s.string(),
      streamName: s.string(),
      tlsEncryption: s.optional(s.lazy(() => tlsEncryptionSchema)),
      _keysMap: {
        destinationAddress: "DestinationAddress",
        destinationPort: "DestinationPort",
        applicationName: "ApplicationName",
        streamName: "StreamName",
        tlsEncryption: "TlsEncryption",
      },
    },
    { additionalProperties: s.json() },
  );
