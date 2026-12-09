import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  addBridgeOutputsResponseSchema,
  type AddBridgeOutputsResponse,
} from "../models/add-bridge-outputs-response.js";
import {
  addFlowOutputsResponseSchema,
  type AddFlowOutputsResponse,
} from "../models/add-flow-outputs-response.js";
import {
  addFlowOutputs420ExceptionSchema,
  type AddFlowOutputs420Exception,
} from "../models/add-flow-outputs420-exception.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  removeBridgeOutputResponseSchema,
  type RemoveBridgeOutputResponse,
} from "../models/remove-bridge-output-response.js";
import {
  removeFlowOutputResponseSchema,
  type RemoveFlowOutputResponse,
} from "../models/remove-flow-output-response.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import {
  updateBridgeOutputResponseSchema,
  type UpdateBridgeOutputResponse,
} from "../models/update-bridge-output-response.js";
import {
  updateFlowOutputResponseSchema,
  type UpdateFlowOutputResponse,
} from "../models/update-flow-output-response.js";
import {
  v1BridgesOutputsRequestUpdateBridgeOutputSchema,
  type V1BridgesOutputsRequestUpdateBridgeOutput,
} from "../models/v1-bridges-outputs-request-update-bridge-output.js";
import {
  v1BridgesOutputsRequestSchema,
  type V1BridgesOutputsRequest,
} from "../models/v1-bridges-outputs-request.js";
import {
  v1FlowsOutputsRequestUpdateFlowOutputSchema,
  type V1FlowsOutputsRequestUpdateFlowOutput,
} from "../models/v1-flows-outputs-request-update-flow-output.js";
import {
  v1FlowsOutputsRequestSchema,
  type V1FlowsOutputsRequest,
} from "../models/v1-flows-outputs-request.js";
import type { Servers } from "../servers.js";

export class Outputs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Bridge Outputs
   *
   * @remarks
   * Adds outputs to an existing bridge.
   *
   * @returns Success
   *
   * @throws {@link Outputs.AddBridgeOutputs2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addBridgeOutputs2(
    request: Outputs.AddBridgeOutputs2Request,
    options?: RequestOptions,
  ): ApiPromise<AddBridgeOutputsResponse, Outputs.AddBridgeOutputs2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/bridges/{BridgeArn}/outputs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "BridgeArn", value: request.bridgeArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1BridgesOutputsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: addBridgeOutputsResponseSchema },
        errorFactory: Outputs.AddBridgeOutputs2Error,
      },
      options,
    );
  }

  /**
   * Add Flow Outputs
   *
   * @remarks
   * Adds outputs to an existing flow. You can create up to 50 outputs per flow.
   *
   * @returns Success
   *
   * @throws {@link Outputs.AddFlowOutputs2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addFlowOutputs2(
    request: Outputs.AddFlowOutputs2Request,
    options?: RequestOptions,
  ): ApiPromise<AddFlowOutputsResponse, Outputs.AddFlowOutputs2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}/outputs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FlowArn", value: request.flowArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1FlowsOutputsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: addFlowOutputsResponseSchema },
        errorFactory: Outputs.AddFlowOutputs2Error,
      },
      options,
    );
  }

  /**
   * Remove Bridge Output
   *
   * @remarks
   * Removes an output from a bridge.
   *
   * @returns Success
   *
   * @throws {@link Outputs.RemoveBridgeOutput2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeBridgeOutput2(
    request: Outputs.RemoveBridgeOutput2Request,
    options?: RequestOptions,
  ): ApiPromise<RemoveBridgeOutputResponse, Outputs.RemoveBridgeOutput2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/bridges/{BridgeArn}/outputs/{OutputName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "BridgeArn", value: request.bridgeArn, schema: s.string() },
          { name: "OutputName", value: request.outputName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: removeBridgeOutputResponseSchema },
        errorFactory: Outputs.RemoveBridgeOutput2Error,
      },
      options,
    );
  }

  /**
   * Remove Flow Output
   *
   * @remarks
   * Removes an output from an existing flow. This request can be made only on an output that does
   * not have an entitlement associated with it. If the output has an entitlement, you must revoke
   * the entitlement instead. When an entitlement is revoked from a flow, the service automatically
   * removes the associated output.
   *
   * @returns Success
   *
   * @throws {@link Outputs.RemoveFlowOutput2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeFlowOutput2(
    request: Outputs.RemoveFlowOutput2Request,
    options?: RequestOptions,
  ): ApiPromise<RemoveFlowOutputResponse, Outputs.RemoveFlowOutput2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}/outputs/{OutputArn}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "FlowArn", value: request.flowArn, schema: s.string() },
          { name: "OutputArn", value: request.outputArn, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: removeFlowOutputResponseSchema },
        errorFactory: Outputs.RemoveFlowOutput2Error,
      },
      options,
    );
  }

  /**
   * Update Bridge Output
   *
   * @remarks
   * Updates an existing bridge output.
   *
   * @returns Success
   *
   * @throws {@link Outputs.UpdateBridgeOutput2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateBridgeOutput2(
    request: Outputs.UpdateBridgeOutput2Request,
    options?: RequestOptions,
  ): ApiPromise<UpdateBridgeOutputResponse, Outputs.UpdateBridgeOutput2Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v1/bridges/{BridgeArn}/outputs/{OutputName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "BridgeArn", value: request.bridgeArn, schema: s.string() },
          { name: "OutputName", value: request.outputName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1BridgesOutputsRequestUpdateBridgeOutputSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateBridgeOutputResponseSchema },
        errorFactory: Outputs.UpdateBridgeOutput2Error,
      },
      options,
    );
  }

  /**
   * Update Flow Output
   *
   * @remarks
   * Updates an existing flow output.
   *
   * @returns Success
   *
   * @throws {@link Outputs.UpdateFlowOutput2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateFlowOutput2(
    request: Outputs.UpdateFlowOutput2Request,
    options?: RequestOptions,
  ): ApiPromise<UpdateFlowOutputResponse, Outputs.UpdateFlowOutput2Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}/outputs/{OutputArn}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "FlowArn", value: request.flowArn, schema: s.string() },
          { name: "OutputArn", value: request.outputArn, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1FlowsOutputsRequestUpdateFlowOutputSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateFlowOutputResponseSchema },
        errorFactory: Outputs.UpdateFlowOutput2Error,
      },
      options,
    );
  }
}

export namespace Outputs {
  export type AddBridgeOutputs2Request = {
    /** The Amazon Resource Name (ARN) of the bridge that you want to update. */
    bridgeArn: string;
    body?: V1BridgesOutputsRequest;
  };

  export class AddBridgeOutputs2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddBridgeOutputs2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type AddFlowOutputs2Request = {
    /** The Amazon Resource Name (ARN) of the flow that you want to add outputs to. */
    flowArn: string;
    body?: V1FlowsOutputsRequest;
  };

  export class AddFlowOutputs2Error extends ApiError {
    declare readonly payload:
      | Declared<"addFlowOutputs420Exception", AddFlowOutputs420Exception>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddFlowOutputs2Error> = [
      {
        on: 420,
        kind: "addFlowOutputs420Exception",
        decode: { kind: "json", schema: addFlowOutputs420ExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type RemoveBridgeOutput2Request = {
    /** The Amazon Resource Name (ARN) of the bridge that you want to update. */
    bridgeArn: string;
    /** The name of the bridge output that you want to remove. */
    outputName: string;
  };

  export class RemoveBridgeOutput2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveBridgeOutput2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type RemoveFlowOutput2Request = {
    /** The Amazon Resource Name (ARN) of the flow that you want to remove an output from. */
    flowArn: string;
    /** The ARN of the output that you want to remove. */
    outputArn: string;
  };

  export class RemoveFlowOutput2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveFlowOutput2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type UpdateBridgeOutput2Request = {
    /** The Amazon Resource Name (ARN) of the bridge that you want to update. */
    bridgeArn: string;
    /** Tname of the output that you want to update. */
    outputName: string;
    body?: V1BridgesOutputsRequestUpdateBridgeOutput;
  };

  export class UpdateBridgeOutput2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateBridgeOutput2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type UpdateFlowOutput2Request = {
    /**
     * The Amazon Resource Name (ARN) of the flow that is associated with the output that you want
     * to update.
     */
    flowArn: string;
    /** The ARN of the output that you want to update. */
    outputArn: string;
    body?: V1FlowsOutputsRequestUpdateFlowOutput;
  };

  export class UpdateFlowOutput2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFlowOutput2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }
}
