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
  batchGetRouterOutputResponseSchema,
  type BatchGetRouterOutputResponse,
} from "../models/batch-get-router-output-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createRouterOutputResponseSchema,
  type CreateRouterOutputResponse,
} from "../models/create-router-output-response.js";
import {
  deleteRouterOutputResponseSchema,
  type DeleteRouterOutputResponse,
} from "../models/delete-router-output-response.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import {
  getRouterOutputResponseSchema,
  type GetRouterOutputResponse,
} from "../models/get-router-output-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  listRouterOutputsResponseSchema,
  type ListRouterOutputsResponse,
} from "../models/list-router-outputs-response.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  restartRouterOutputResponseSchema,
  type RestartRouterOutputResponse,
} from "../models/restart-router-output-response.js";
import {
  routerOutputServiceQuotaExceededExceptionSchema,
  type RouterOutputServiceQuotaExceededException,
} from "../models/router-output-service-quota-exceeded-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  startRouterOutputResponseSchema,
  type StartRouterOutputResponse,
} from "../models/start-router-output-response.js";
import {
  stopRouterOutputResponseSchema,
  type StopRouterOutputResponse,
} from "../models/stop-router-output-response.js";
import {
  takeRouterInputResponseSchema,
  type TakeRouterInputResponse,
} from "../models/take-router-input-response.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import {
  updateRouterOutputResponseSchema,
  type UpdateRouterOutputResponse,
} from "../models/update-router-output-response.js";
import {
  v1RouterOutputRequestUpdateRouterOutputSchema,
  type V1RouterOutputRequestUpdateRouterOutput,
} from "../models/v1-router-output-request-update-router-output.js";
import {
  v1RouterOutputRequestSchema,
  type V1RouterOutputRequest,
} from "../models/v1-router-output-request.js";
import {
  v1RouterOutputTakeRouterInputRequestSchema,
  type V1RouterOutputTakeRouterInputRequest,
} from "../models/v1-router-output-take-router-input-request.js";
import {
  v1RouterOutputsRequestSchema,
  type V1RouterOutputsRequest,
} from "../models/v1-router-outputs-request.js";
import type { Servers } from "../servers.js";

export class RouteroutputApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Get Router Output
   *
   * @remarks
   * Retrieves information about multiple router outputs in AWS Elemental MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link RouteroutputApi.BatchGetRouterOutput2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetRouterOutput2(
    request: RouteroutputApi.BatchGetRouterOutput2Request,
    options?: RequestOptions,
  ): ApiPromise<BatchGetRouterOutputResponse, RouteroutputApi.BatchGetRouterOutput2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/routerOutputs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "arns", value: request.arns, schema: s.array(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: batchGetRouterOutputResponseSchema },
        errorFactory: RouteroutputApi.BatchGetRouterOutput2Error,
      },
      options,
    );
  }

  /**
   * Create Router Output
   *
   * @remarks
   * Creates a new router output in AWS Elemental MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link RouteroutputApi.CreateRouterOutputError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createRouterOutput(
    request: RouteroutputApi.CreateRouterOutputRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateRouterOutputResponse, RouteroutputApi.CreateRouterOutputError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/routerOutput"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1RouterOutputRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createRouterOutputResponseSchema },
        errorFactory: RouteroutputApi.CreateRouterOutputError,
      },
      options,
    );
  }

  /**
   * Delete Router Output
   *
   * @remarks
   * Deletes a router output from AWS Elemental MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link RouteroutputApi.DeleteRouterOutputError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteRouterOutput(
    request: RouteroutputApi.DeleteRouterOutputRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteRouterOutputResponse, RouteroutputApi.DeleteRouterOutputError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/routerOutput/{Arn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Arn", value: request.arn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteRouterOutputResponseSchema },
        errorFactory: RouteroutputApi.DeleteRouterOutputError,
      },
      options,
    );
  }

  /**
   * Get Router Output
   *
   * @remarks
   * Retrieves information about a specific router output in AWS Elemental MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link RouteroutputApi.GetRouterOutputError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRouterOutput(
    request: RouteroutputApi.GetRouterOutputRequest,
    options?: RequestOptions,
  ): ApiPromise<GetRouterOutputResponse, RouteroutputApi.GetRouterOutputError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/routerOutput/{Arn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Arn", value: request.arn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getRouterOutputResponseSchema },
        errorFactory: RouteroutputApi.GetRouterOutputError,
      },
      options,
    );
  }

  /**
   * List Router Outputs
   *
   * @remarks
   * Retrieves a list of router outputs in AWS Elemental MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link RouteroutputApi.ListRouterOutputs2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRouterOutputs2(
    request: RouteroutputApi.ListRouterOutputs2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ListRouterOutputsResponse, RouteroutputApi.ListRouterOutputs2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/routerOutputs"),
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
          schema: s.optional(s.lazy(() => v1RouterOutputsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listRouterOutputsResponseSchema },
        errorFactory: RouteroutputApi.ListRouterOutputs2Error,
      },
      options,
    );
  }

  /**
   * Restart Router Output
   *
   * @remarks
   * Restarts a router output. This operation can be used to recover from errors or refresh the
   * output state.
   *
   * @returns Success
   *
   * @throws {@link RouteroutputApi.RestartRouterOutputError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  restartRouterOutput(
    request: RouteroutputApi.RestartRouterOutputRequest,
    options?: RequestOptions,
  ): ApiPromise<RestartRouterOutputResponse, RouteroutputApi.RestartRouterOutputError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/routerOutput/restart/{Arn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Arn", value: request.arn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: restartRouterOutputResponseSchema },
        errorFactory: RouteroutputApi.RestartRouterOutputError,
      },
      options,
    );
  }

  /**
   * Start Router Output
   *
   * @remarks
   * Starts a router output in AWS Elemental MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link RouteroutputApi.StartRouterOutputError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startRouterOutput(
    request: RouteroutputApi.StartRouterOutputRequest,
    options?: RequestOptions,
  ): ApiPromise<StartRouterOutputResponse, RouteroutputApi.StartRouterOutputError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/routerOutput/start/{Arn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Arn", value: request.arn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: startRouterOutputResponseSchema },
        errorFactory: RouteroutputApi.StartRouterOutputError,
      },
      options,
    );
  }

  /**
   * Stop Router Output
   *
   * @remarks
   * Stops a router output in AWS Elemental MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link RouteroutputApi.StopRouterOutputError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopRouterOutput(
    request: RouteroutputApi.StopRouterOutputRequest,
    options?: RequestOptions,
  ): ApiPromise<StopRouterOutputResponse, RouteroutputApi.StopRouterOutputError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/routerOutput/stop/{Arn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Arn", value: request.arn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: stopRouterOutputResponseSchema },
        errorFactory: RouteroutputApi.StopRouterOutputError,
      },
      options,
    );
  }

  /**
   * Take Router Input
   *
   * @remarks
   * Associates a router input with a router output in AWS Elemental MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link RouteroutputApi.TakeRouterInputError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  takeRouterInput(
    request: RouteroutputApi.TakeRouterInputRequest,
    options?: RequestOptions,
  ): ApiPromise<TakeRouterInputResponse, RouteroutputApi.TakeRouterInputError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v1/routerOutput/takeRouterInput/{RouterOutputArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "RouterOutputArn", value: request.routerOutputArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1RouterOutputTakeRouterInputRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: takeRouterInputResponseSchema },
        errorFactory: RouteroutputApi.TakeRouterInputError,
      },
      options,
    );
  }

  /**
   * Update Router Output
   *
   * @remarks
   * Updates the configuration of an existing router output in AWS Elemental MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link RouteroutputApi.UpdateRouterOutputError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateRouterOutput(
    request: RouteroutputApi.UpdateRouterOutputRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateRouterOutputResponse, RouteroutputApi.UpdateRouterOutputError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v1/routerOutput/{Arn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Arn", value: request.arn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1RouterOutputRequestUpdateRouterOutputSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateRouterOutputResponseSchema },
        errorFactory: RouteroutputApi.UpdateRouterOutputError,
      },
      options,
    );
  }
}

export namespace RouteroutputApi {
  export type BatchGetRouterOutput2Request = {
    /**
     * The Amazon Resource Names (ARNs) of the router outputs you want to retrieve information
     * about.
     */
    arns: string[];
  };

  export class BatchGetRouterOutput2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetRouterOutput2Error> = [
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

  export type CreateRouterOutputRequest = {
    body?: V1RouterOutputRequest;
  };

  export class CreateRouterOutputError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"routerOutputServiceQuotaExceededException", RouterOutputServiceQuotaExceededException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRouterOutputError> = [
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
        kind: "routerOutputServiceQuotaExceededException",
        decode: { kind: "json", schema: routerOutputServiceQuotaExceededExceptionSchema },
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

  export type DeleteRouterOutputRequest = {
    /** The Amazon Resource Name (ARN) of the router output that you want to delete. */
    arn: string;
  };

  export class DeleteRouterOutputError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRouterOutputError> = [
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

  export type GetRouterOutputRequest = {
    /**
     * The Amazon Resource Name (ARN) of the router output that you want to retrieve information
     * about.
     */
    arn: string;
  };

  export class GetRouterOutputError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRouterOutputError> = [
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

  export type ListRouterOutputs2Request = {
    /** The maximum number of router outputs to return in the response. */
    maxResults?: number;
    /** A token used to retrieve the next page of results. */
    nextToken?: string;
    body?: V1RouterOutputsRequest;
  };

  export class ListRouterOutputs2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRouterOutputs2Error> = [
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

  export type RestartRouterOutputRequest = {
    /** The Amazon Resource Name (ARN) of the router output that you want to restart. */
    arn: string;
  };

  export class RestartRouterOutputError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RestartRouterOutputError> = [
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

  export type StartRouterOutputRequest = {
    /** The Amazon Resource Name (ARN) of the router output that you want to start. */
    arn: string;
  };

  export class StartRouterOutputError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartRouterOutputError> = [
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

  export type StopRouterOutputRequest = {
    /** The Amazon Resource Name (ARN) of the router output that you want to stop. */
    arn: string;
  };

  export class StopRouterOutputError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopRouterOutputError> = [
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

  export type TakeRouterInputRequest = {
    /**
     * The Amazon Resource Name (ARN) of the router output that you want to associate with a router
     * input.
     */
    routerOutputArn: string;
    body?: V1RouterOutputTakeRouterInputRequest;
  };

  export class TakeRouterInputError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TakeRouterInputError> = [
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

  export type UpdateRouterOutputRequest = {
    /** The Amazon Resource Name (ARN) of the router output that you want to update. */
    arn: string;
    body?: V1RouterOutputRequestUpdateRouterOutput;
  };

  export class UpdateRouterOutputError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRouterOutputError> = [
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
