import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import {
  batchGetRouterInputResponseSchema,
  type BatchGetRouterInputResponse,
} from "../models/batch-get-router-input-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createRouterInputResponseSchema,
  type CreateRouterInputResponse,
} from "../models/create-router-input-response.js";
import {
  deleteRouterInputResponseSchema,
  type DeleteRouterInputResponse,
} from "../models/delete-router-input-response.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import {
  getRouterInputResponseSchema,
  type GetRouterInputResponse,
} from "../models/get-router-input-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  listRouterInputsResponseSchema,
  type ListRouterInputsResponse,
} from "../models/list-router-inputs-response.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  restartRouterInputResponseSchema,
  type RestartRouterInputResponse,
} from "../models/restart-router-input-response.js";
import {
  routerInputServiceQuotaExceededExceptionSchema,
  type RouterInputServiceQuotaExceededException,
} from "../models/router-input-service-quota-exceeded-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  startRouterInputResponseSchema,
  type StartRouterInputResponse,
} from "../models/start-router-input-response.js";
import {
  stopRouterInputResponseSchema,
  type StopRouterInputResponse,
} from "../models/stop-router-input-response.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import {
  updateRouterInputResponseSchema,
  type UpdateRouterInputResponse,
} from "../models/update-router-input-response.js";
import {
  v1RouterInputRequestUpdateRouterInputSchema,
  type V1RouterInputRequestUpdateRouterInput,
} from "../models/v1-router-input-request-update-router-input.js";
import { v1RouterInputRequestSchema, type V1RouterInputRequest } from "../models/v1-router-input-request.js";
import {
  v1RouterInputsRequestSchema,
  type V1RouterInputsRequest,
} from "../models/v1-router-inputs-request.js";
import type { Servers } from "../servers.js";

export class RouterinputApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Get Router Input
   *
   * @remarks
   * Retrieves information about multiple router inputs in AWS Elemental MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link RouterinputApi.BatchGetRouterInput2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetRouterInput2(
    request: RouterinputApi.BatchGetRouterInput2Request,
    options?: RequestOptions,
  ): ApiPromise<BatchGetRouterInputResponse, RouterinputApi.BatchGetRouterInput2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/routerInputs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "arns", value: request.arns, schema: s.array(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: batchGetRouterInputResponseSchema },
        errorFactory: RouterinputApi.BatchGetRouterInput2Error,
      },
      options,
    );
  }

  /**
   * Create Router Input
   *
   * @remarks
   * Creates a new router input in AWS Elemental MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link RouterinputApi.CreateRouterInputError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createRouterInput(
    request: RouterinputApi.CreateRouterInputRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateRouterInputResponse, RouterinputApi.CreateRouterInputError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/routerInput"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1RouterInputRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createRouterInputResponseSchema },
        errorFactory: RouterinputApi.CreateRouterInputError,
      },
      options,
    );
  }

  /**
   * Delete Router Input
   *
   * @remarks
   * Deletes a router input from AWS Elemental MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link RouterinputApi.DeleteRouterInputError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteRouterInput(
    request: RouterinputApi.DeleteRouterInputRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteRouterInputResponse, RouterinputApi.DeleteRouterInputError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/routerInput/{Arn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Arn", value: request.arn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteRouterInputResponseSchema },
        errorFactory: RouterinputApi.DeleteRouterInputError,
      },
      options,
    );
  }

  /**
   * Get Router Input
   *
   * @remarks
   * Retrieves information about a specific router input in AWS Elemental MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link RouterinputApi.GetRouterInputError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRouterInput(
    request: RouterinputApi.GetRouterInputRequest,
    options?: RequestOptions,
  ): ApiPromise<GetRouterInputResponse, RouterinputApi.GetRouterInputError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/routerInput/{Arn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Arn", value: request.arn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getRouterInputResponseSchema },
        errorFactory: RouterinputApi.GetRouterInputError,
      },
      options,
    );
  }

  /**
   * List Router Inputs
   *
   * @remarks
   * Retrieves a list of router inputs in AWS Elemental MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link RouterinputApi.ListRouterInputs2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRouterInputs2(
    request: RouterinputApi.ListRouterInputs2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ListRouterInputsResponse, RouterinputApi.ListRouterInputs2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/routerInputs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1RouterInputsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listRouterInputsResponseSchema },
        errorFactory: RouterinputApi.ListRouterInputs2Error,
      },
      options,
    );
  }

  /**
   * Restart Router Input
   *
   * @remarks
   * Restarts a router input. This operation can be used to recover from errors or refresh the input
   * state.
   *
   * @returns Success
   *
   * @throws {@link RouterinputApi.RestartRouterInputError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  restartRouterInput(
    request: RouterinputApi.RestartRouterInputRequest,
    options?: RequestOptions,
  ): ApiPromise<RestartRouterInputResponse, RouterinputApi.RestartRouterInputError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/routerInput/restart/{Arn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Arn", value: request.arn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: restartRouterInputResponseSchema },
        errorFactory: RouterinputApi.RestartRouterInputError,
      },
      options,
    );
  }

  /**
   * Start Router Input
   *
   * @remarks
   * Starts a router input in AWS Elemental MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link RouterinputApi.StartRouterInputError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startRouterInput(
    request: RouterinputApi.StartRouterInputRequest,
    options?: RequestOptions,
  ): ApiPromise<StartRouterInputResponse, RouterinputApi.StartRouterInputError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/routerInput/start/{Arn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Arn", value: request.arn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: startRouterInputResponseSchema },
        errorFactory: RouterinputApi.StartRouterInputError,
      },
      options,
    );
  }

  /**
   * Stop Router Input
   *
   * @remarks
   * Stops a router input in AWS Elemental MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link RouterinputApi.StopRouterInputError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopRouterInput(
    request: RouterinputApi.StopRouterInputRequest,
    options?: RequestOptions,
  ): ApiPromise<StopRouterInputResponse, RouterinputApi.StopRouterInputError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/routerInput/stop/{Arn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Arn", value: request.arn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: stopRouterInputResponseSchema },
        errorFactory: RouterinputApi.StopRouterInputError,
      },
      options,
    );
  }

  /**
   * Update Router Input
   *
   * @remarks
   * Updates the configuration of an existing router input in AWS Elemental MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link RouterinputApi.UpdateRouterInputError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateRouterInput(
    request: RouterinputApi.UpdateRouterInputRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateRouterInputResponse, RouterinputApi.UpdateRouterInputError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v1/routerInput/{Arn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Arn", value: request.arn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1RouterInputRequestUpdateRouterInputSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateRouterInputResponseSchema },
        errorFactory: RouterinputApi.UpdateRouterInputError,
      },
      options,
    );
  }
}

export namespace RouterinputApi {
  export type BatchGetRouterInput2Request = {
    /**
     * The Amazon Resource Names (ARNs) of the router inputs you want to retrieve information about.
     */
    arns: string[];
  };

  export class BatchGetRouterInput2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetRouterInput2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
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

  export type CreateRouterInputRequest = {
    body?: V1RouterInputRequest;
  };

  export class CreateRouterInputError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"routerInputServiceQuotaExceededException", RouterInputServiceQuotaExceededException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRouterInputError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      {
        on: 420,
        kind: "routerInputServiceQuotaExceededException",
        decode: { kind: "json", schema: routerInputServiceQuotaExceededExceptionSchema },
      },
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

  export type DeleteRouterInputRequest = {
    /** The Amazon Resource Name (ARN) of the router input that you want to delete. */
    arn: string;
  };

  export class DeleteRouterInputError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRouterInputError> = [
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

  export type GetRouterInputRequest = {
    /** The Amazon Resource Name (ARN) of the router input to retrieve information about. */
    arn: string;
  };

  export class GetRouterInputError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRouterInputError> = [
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

  export type ListRouterInputs2Request = {
    /** The maximum number of router inputs to return in the response. */
    maxResults?: number;
    /** A token used to retrieve the next page of results. */
    nextToken?: string;
    body?: V1RouterInputsRequest;
  };

  export class ListRouterInputs2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRouterInputs2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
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

  export type RestartRouterInputRequest = {
    /** The Amazon Resource Name (ARN) of the router input that you want to restart. */
    arn: string;
  };

  export class RestartRouterInputError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RestartRouterInputError> = [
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

  export type StartRouterInputRequest = {
    /** The Amazon Resource Name (ARN) of the router input that you want to start. */
    arn: string;
  };

  export class StartRouterInputError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartRouterInputError> = [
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

  export type StopRouterInputRequest = {
    /** The Amazon Resource Name (ARN) of the router input that you want to stop. */
    arn: string;
  };

  export class StopRouterInputError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopRouterInputError> = [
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

  export type UpdateRouterInputRequest = {
    /** The Amazon Resource Name (ARN) of the router input that you want to update. */
    arn: string;
    body?: V1RouterInputRequestUpdateRouterInput;
  };

  export class UpdateRouterInputError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRouterInputError> = [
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
}
