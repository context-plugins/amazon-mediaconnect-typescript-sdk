import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encodingNameSchema, type EncodingName } from "./encoding-name.js";
import {
  inputConfigurationRequestSchema,
  type InputConfigurationRequest,
} from "./input-configuration-request.js";

export type MediaStreamSourceConfigurationRequest = {
  /**
   * The format that was used to encode the data. For ancillary data streams, set the encoding name
   * to smpte291. For audio streams, set the encoding name to pcm. For video, 2110 streams, set the
   * encoding name to raw. For video, JPEG XS streams, set the encoding name to jxsv.
   */
  encodingName: EncodingName;
  /** The media streams that you want to associate with the source. */
  inputConfigurations?: InputConfigurationRequest[];
  /** The name of the media stream. */
  mediaStreamName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaStreamSourceConfigurationRequestSchema: Schema<MediaStreamSourceConfigurationRequest> =
  s.object<MediaStreamSourceConfigurationRequest>(
    {
      encodingName: encodingNameSchema,
      inputConfigurations: s.optional(s.array(s.lazy(() => inputConfigurationRequestSchema))),
      mediaStreamName: s.string(),
      _keysMap: {
        encodingName: "EncodingName",
        inputConfigurations: "InputConfigurations",
        mediaStreamName: "MediaStreamName",
      },
    },
    { additionalProperties: s.json() },
  );
