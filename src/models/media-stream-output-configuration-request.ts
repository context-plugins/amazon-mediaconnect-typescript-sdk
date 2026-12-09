import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationConfigurationRequestSchema,
  type DestinationConfigurationRequest,
} from "./destination-configuration-request.js";
import {
  encodingNameMediaStreamOutputConfigurationRequestSchema,
  type EncodingNameMediaStreamOutputConfigurationRequest,
} from "./encoding-name-media-stream-output-configuration-request.js";
import {
  encodingParametersRequestSchema,
  type EncodingParametersRequest,
} from "./encoding-parameters-request.js";

export type MediaStreamOutputConfigurationRequest = {
  /** The media streams that you want to associate with the output. */
  destinationConfigurations?: DestinationConfigurationRequest[];
  /**
   * The format that will be used to encode the data. For ancillary data streams, set the encoding
   * name to smpte291. For audio streams, set the encoding name to pcm. For video, 2110 streams, set
   * the encoding name to raw. For video, JPEG XS streams, set the encoding name to jxsv.
   */
  encodingName: EncodingNameMediaStreamOutputConfigurationRequest;
  encodingParameters?: EncodingParametersRequest;
  /** The name of the media stream that is associated with the output. */
  mediaStreamName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaStreamOutputConfigurationRequestSchema: Schema<MediaStreamOutputConfigurationRequest> =
  s.object<MediaStreamOutputConfigurationRequest>(
    {
      destinationConfigurations: s.optional(s.array(s.lazy(() => destinationConfigurationRequestSchema))),
      encodingName: encodingNameMediaStreamOutputConfigurationRequestSchema,
      encodingParameters: s.optional(s.lazy(() => encodingParametersRequestSchema)),
      mediaStreamName: s.string(),
      _keysMap: {
        destinationConfigurations: "DestinationConfigurations",
        encodingName: "EncodingName",
        encodingParameters: "EncodingParameters",
        mediaStreamName: "MediaStreamName",
      },
    },
    { additionalProperties: s.json() },
  );
