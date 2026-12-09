import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encodingNameSchema, type EncodingName } from "./encoding-name.js";
import { inputConfigurationSchema, type InputConfiguration } from "./input-configuration.js";

export type MediaStreamSourceConfiguration = {
  /**
   * The format that was used to encode the data. For ancillary data streams, set the encoding name
   * to smpte291. For audio streams, set the encoding name to pcm. For video, 2110 streams, set the
   * encoding name to raw. For video, JPEG XS streams, set the encoding name to jxsv.
   */
  encodingName: EncodingName;
  /** The media streams that you want to associate with the source. */
  inputConfigurations?: InputConfiguration[];
  /** A name that helps you distinguish one media stream from another. */
  mediaStreamName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaStreamSourceConfigurationSchema: Schema<MediaStreamSourceConfiguration> =
  s.object<MediaStreamSourceConfiguration>(
    {
      encodingName: encodingNameSchema,
      inputConfigurations: s.optional(s.array(s.lazy(() => inputConfigurationSchema))),
      mediaStreamName: s.string(),
      _keysMap: {
        encodingName: "EncodingName",
        inputConfigurations: "InputConfigurations",
        mediaStreamName: "MediaStreamName",
      },
    },
    { additionalProperties: s.json() },
  );
