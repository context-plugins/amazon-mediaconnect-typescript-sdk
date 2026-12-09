import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { interfaceRequestSchema, type InterfaceRequest } from "./interface-request.js";

export type InputConfigurationRequest = {
  /** The port that you want the flow to listen on for an incoming media stream. */
  inputPort: number;
  interface: InterfaceRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputConfigurationRequestSchema: Schema<InputConfigurationRequest> =
  s.object<InputConfigurationRequest>(
    {
      inputPort: s.int(),
      interface: interfaceRequestSchema,
      _keysMap: {
        inputPort: "InputPort",
        interface: "Interface",
      },
    },
    { additionalProperties: s.json() },
  );
