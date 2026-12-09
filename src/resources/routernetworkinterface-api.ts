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
  batchGetRouterNetworkInterfaceResponseSchema,
  type BatchGetRouterNetworkInterfaceResponse,
} from "../models/batch-get-router-network-interface-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createRouterNetworkInterfaceResponseSchema,
  type CreateRouterNetworkInterfaceResponse,
} from "../models/create-router-network-interface-response.js";
import {
  deleteRouterNetworkInterfaceResponseSchema,
  type DeleteRouterNetworkInterfaceResponse,
} from "../models/delete-router-network-interface-response.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import {
  getRouterNetworkInterfaceResponseSchema,
  type GetRouterNetworkInterfaceResponse,
} from "../models/get-router-network-interface-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  listRouterNetworkInterfacesResponseSchema,
  type ListRouterNetworkInterfacesResponse,
} from "../models/list-router-network-interfaces-response.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  routerNetworkInterfaceServiceQuotaExceededExceptionSchema,
  type RouterNetworkInterfaceServiceQuotaExceededException,
} from "../models/router-network-interface-service-quota-exceeded-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import {
  updateRouterNetworkInterfaceResponseSchema,
  type UpdateRouterNetworkInterfaceResponse,
} from "../models/update-router-network-interface-response.js";
import {
  v1RouterNetworkInterfaceRequestUpdateRouterNetworkInterfaceSchema,
  type V1RouterNetworkInterfaceRequestUpdateRouterNetworkInterface,
} from "../models/v1-router-network-interface-request-update-router-network-interface.js";
import {
  v1RouterNetworkInterfaceRequestSchema,
  type V1RouterNetworkInterfaceRequest,
} from "../models/v1-router-network-interface-request.js";
import {
  v1RouterNetworkInterfacesRequestSchema,
  type V1RouterNetworkInterfacesRequest,
} from "../models/v1-router-network-interfaces-request.js";
import type { Servers } from "../servers.js";

export class RouternetworkinterfaceApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Get Router Network Interface
   *
   * @remarks
   * Retrieves information about multiple router network interfaces in AWS Elemental MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link RouternetworkinterfaceApi.BatchGetRouterNetworkInterface2Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetRouterNetworkInterface2(
    request: RouternetworkinterfaceApi.BatchGetRouterNetworkInterface2Request,
    options?: RequestOptions,
  ): ApiPromise<
    BatchGetRouterNetworkInterfaceResponse,
    RouternetworkinterfaceApi.BatchGetRouterNetworkInterface2Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/routerNetworkInterfaces"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "arns", value: request.arns, schema: s.array(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: batchGetRouterNetworkInterfaceResponseSchema },
        errorFactory: RouternetworkinterfaceApi.BatchGetRouterNetworkInterface2Error,
      },
      options,
    );
  }

  /**
   * Create Router Network Interface
   *
   * @remarks
   * Creates a new router network interface in AWS Elemental MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link RouternetworkinterfaceApi.CreateRouterNetworkInterfaceError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createRouterNetworkInterface(
    request: RouternetworkinterfaceApi.CreateRouterNetworkInterfaceRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    CreateRouterNetworkInterfaceResponse,
    RouternetworkinterfaceApi.CreateRouterNetworkInterfaceError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/routerNetworkInterface"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1RouterNetworkInterfaceRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createRouterNetworkInterfaceResponseSchema },
        errorFactory: RouternetworkinterfaceApi.CreateRouterNetworkInterfaceError,
      },
      options,
    );
  }

  /**
   * Delete Router Network Interface
   *
   * @remarks
   * Deletes a router network interface from AWS Elemental MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link RouternetworkinterfaceApi.DeleteRouterNetworkInterfaceError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteRouterNetworkInterface(
    request: RouternetworkinterfaceApi.DeleteRouterNetworkInterfaceRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DeleteRouterNetworkInterfaceResponse,
    RouternetworkinterfaceApi.DeleteRouterNetworkInterfaceError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/routerNetworkInterface/{Arn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Arn", value: request.arn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteRouterNetworkInterfaceResponseSchema },
        errorFactory: RouternetworkinterfaceApi.DeleteRouterNetworkInterfaceError,
      },
      options,
    );
  }

  /**
   * Get Router Network Interface
   *
   * @remarks
   * Retrieves information about a specific router network interface in AWS Elemental MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link RouternetworkinterfaceApi.GetRouterNetworkInterfaceError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRouterNetworkInterface(
    request: RouternetworkinterfaceApi.GetRouterNetworkInterfaceRequest,
    options?: RequestOptions,
  ): ApiPromise<GetRouterNetworkInterfaceResponse, RouternetworkinterfaceApi.GetRouterNetworkInterfaceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/routerNetworkInterface/{Arn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Arn", value: request.arn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getRouterNetworkInterfaceResponseSchema },
        errorFactory: RouternetworkinterfaceApi.GetRouterNetworkInterfaceError,
      },
      options,
    );
  }

  /**
   * List Router Network Interfaces
   *
   * @remarks
   * Retrieves a list of router network interfaces in AWS Elemental MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link RouternetworkinterfaceApi.ListRouterNetworkInterfaces2Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRouterNetworkInterfaces2(
    request: RouternetworkinterfaceApi.ListRouterNetworkInterfaces2Request = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListRouterNetworkInterfacesResponse,
    RouternetworkinterfaceApi.ListRouterNetworkInterfaces2Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/routerNetworkInterfaces"),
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
          schema: s.optional(s.lazy(() => v1RouterNetworkInterfacesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listRouterNetworkInterfacesResponseSchema },
        errorFactory: RouternetworkinterfaceApi.ListRouterNetworkInterfaces2Error,
      },
      options,
    );
  }

  /**
   * Update Router Network Interface
   *
   * @remarks
   * Updates the configuration of an existing router network interface in AWS Elemental
   * MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link RouternetworkinterfaceApi.UpdateRouterNetworkInterfaceError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateRouterNetworkInterface(
    request: RouternetworkinterfaceApi.UpdateRouterNetworkInterfaceRequest,
    options?: RequestOptions,
  ): ApiPromise<
    UpdateRouterNetworkInterfaceResponse,
    RouternetworkinterfaceApi.UpdateRouterNetworkInterfaceError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v1/routerNetworkInterface/{Arn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Arn", value: request.arn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1RouterNetworkInterfaceRequestUpdateRouterNetworkInterfaceSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateRouterNetworkInterfaceResponseSchema },
        errorFactory: RouternetworkinterfaceApi.UpdateRouterNetworkInterfaceError,
      },
      options,
    );
  }
}

export namespace RouternetworkinterfaceApi {
  export type BatchGetRouterNetworkInterface2Request = {
    /**
     * The Amazon Resource Names (ARNs) of the router network interfaces you want to retrieve
     * information about.
     */
    arns: string[];
  };

  export class BatchGetRouterNetworkInterface2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetRouterNetworkInterface2Error> = [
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

  export type CreateRouterNetworkInterfaceRequest = {
    body?: V1RouterNetworkInterfaceRequest;
  };

  export class CreateRouterNetworkInterfaceError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<
          "routerNetworkInterfaceServiceQuotaExceededException",
          RouterNetworkInterfaceServiceQuotaExceededException
        >
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRouterNetworkInterfaceError> = [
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
        kind: "routerNetworkInterfaceServiceQuotaExceededException",
        decode: { kind: "json", schema: routerNetworkInterfaceServiceQuotaExceededExceptionSchema },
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

  export type DeleteRouterNetworkInterfaceRequest = {
    /** The Amazon Resource Name (ARN) of the router network interface that you want to delete. */
    arn: string;
  };

  export class DeleteRouterNetworkInterfaceError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRouterNetworkInterfaceError> = [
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

  export type GetRouterNetworkInterfaceRequest = {
    /**
     * The Amazon Resource Name (ARN) of the router network interface that you want to retrieve
     * information about.
     */
    arn: string;
  };

  export class GetRouterNetworkInterfaceError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRouterNetworkInterfaceError> = [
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

  export type ListRouterNetworkInterfaces2Request = {
    /** The maximum number of router network interfaces to return in the response. */
    maxResults?: number;
    /** A token used to retrieve the next page of results. */
    nextToken?: string;
    body?: V1RouterNetworkInterfacesRequest;
  };

  export class ListRouterNetworkInterfaces2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRouterNetworkInterfaces2Error> = [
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

  export type UpdateRouterNetworkInterfaceRequest = {
    /** The Amazon Resource Name (ARN) of the router network interface that you want to update. */
    arn: string;
    body?: V1RouterNetworkInterfaceRequestUpdateRouterNetworkInterface;
  };

  export class UpdateRouterNetworkInterfaceError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRouterNetworkInterfaceError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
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
}
