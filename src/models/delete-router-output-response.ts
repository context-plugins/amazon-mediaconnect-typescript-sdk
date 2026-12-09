import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateDeleteRouterOutputResponseSchema,
  type StateDeleteRouterOutputResponse,
} from "./state-delete-router-output-response.js";

export type DeleteRouterOutputResponse = {
  /** The ARN of the deleted router output. */
  arn: string;
  /** The name of the deleted router output. */
  name: string;
  /**
   * The current state of the deleted router output, indicating where it is in the deletion process.
   */
  state: StateDeleteRouterOutputResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRouterOutputResponseSchema: Schema<DeleteRouterOutputResponse> =
  s.object<DeleteRouterOutputResponse>(
    {
      arn: s.string(),
      name: s.string(),
      state: stateDeleteRouterOutputResponseSchema,
      _keysMap: {
        arn: "Arn",
        name: "Name",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
