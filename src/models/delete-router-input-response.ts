import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateDeleteRouterInputResponseSchema,
  type StateDeleteRouterInputResponse,
} from "./state-delete-router-input-response.js";

export type DeleteRouterInputResponse = {
  /** The ARN of the deleted router input. */
  arn: string;
  /** The name of the deleted router input. */
  name: string;
  /**
   * The current state of the deleted router input, indicating where it is in the deletion process.
   */
  state: StateDeleteRouterInputResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRouterInputResponseSchema: Schema<DeleteRouterInputResponse> =
  s.object<DeleteRouterInputResponse>(
    {
      arn: s.string(),
      name: s.string(),
      state: stateDeleteRouterInputResponseSchema,
      _keysMap: {
        arn: "Arn",
        name: "Name",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
