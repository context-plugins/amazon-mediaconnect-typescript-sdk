import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationConfigurationSchema,
  type DestinationConfiguration,
} from "./destination-configuration.js";
import { encodingNameSchema, type EncodingName } from "./encoding-name.js";
import { encodingParametersSchema, type EncodingParameters } from "./encoding-parameters.js";

export type MediaStreamOutputConfiguration = {
  /** The transport parameters that are associated with each outbound media stream. */
  destinationConfigurations?: DestinationConfiguration[];
  /**
   * The format that was used to encode the data. For ancillary data streams, set the encoding name
   * to smpte291. For audio streams, set the encoding name to pcm. For video, 2110 streams, set the
   * encoding name to raw. For video, JPEG XS streams, set the encoding name to jxsv.
   */
  encodingName: EncodingName;
  encodingParameters?: EncodingParameters;
  /** The name of the media stream. */
  mediaStreamName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaStreamOutputConfigurationSchema: Schema<MediaStreamOutputConfiguration> =
  s.object<MediaStreamOutputConfiguration>(
    {
      destinationConfigurations: s.optional(s.array(s.lazy(() => destinationConfigurationSchema))),
      encodingName: encodingNameSchema,
      encodingParameters: s.optional(s.lazy(() => encodingParametersSchema)),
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
