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
  describeOfferingResponseSchema,
  type DescribeOfferingResponse,
} from "../models/describe-offering-response.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  listOfferingsResponseSchema,
  type ListOfferingsResponse,
} from "../models/list-offerings-response.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  purchaseOfferingResponseSchema,
  type PurchaseOfferingResponse,
} from "../models/purchase-offering-response.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import { v1OfferingsRequestSchema, type V1OfferingsRequest } from "../models/v1-offerings-request.js";
import type { Servers } from "../servers.js";

export class Offerings {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Offering
   *
   * @remarks
   * Displays the details of an offering. The response includes the offering description, duration,
   * outbound bandwidth, price, and Amazon Resource Name (ARN).
   *
   * @returns Success
   *
   * @throws {@link Offerings.DescribeOfferingError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeOffering(
    request: Offerings.DescribeOfferingRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeOfferingResponse, Offerings.DescribeOfferingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/offerings/{OfferingArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "OfferingArn", value: request.offeringArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeOfferingResponseSchema },
        errorFactory: Offerings.DescribeOfferingError,
      },
      options,
    );
  }

  /**
   * List Offerings
   *
   * @remarks
   * Displays a list of all offerings that are available to this account in the current Amazon Web
   * Services Region. If you have an active reservation (which means you've purchased an offering
   * that has already started and hasn't expired yet), your account isn't eligible for other
   * offerings.
   *
   * @returns Success
   *
   * @throws {@link Offerings.ListOfferingsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listOfferings(
    request: Offerings.ListOfferingsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListOfferingsResponse, Offerings.ListOfferingsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/offerings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listOfferingsResponseSchema },
        errorFactory: Offerings.ListOfferingsError,
      },
      options,
    );
  }

  /**
   * Purchase Offering
   *
   * @remarks
   * Submits a request to purchase an offering. If you already have an active reservation, you can't
   * purchase another offering.
   *
   * @returns Success
   *
   * @throws {@link Offerings.PurchaseOfferingError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  purchaseOffering(
    request: Offerings.PurchaseOfferingRequest,
    options?: RequestOptions,
  ): ApiPromise<PurchaseOfferingResponse, Offerings.PurchaseOfferingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/offerings/{OfferingArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "OfferingArn", value: request.offeringArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1OfferingsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: purchaseOfferingResponseSchema },
        errorFactory: Offerings.PurchaseOfferingError,
      },
      options,
    );
  }
}

export namespace Offerings {
  export type DescribeOfferingRequest = {
    /** The ARN of the offering. */
    offeringArn: string;
  };

  export class DescribeOfferingError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeOfferingError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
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

  export type ListOfferingsRequest = {
    /**
     * The maximum number of results to return per API request. For example, you submit a
     * ListOfferings request with MaxResults set at 5. Although 20 items match your request, the
     * service returns no more than the first 5 items. (The service also returns a NextToken value
     * that you can use to fetch the next batch of results.) The service might return fewer results
     * than the MaxResults value. If MaxResults is not included in the request, the service defaults
     * to pagination with a maximum of 10 results per page.
     */
    maxResults?: number;
    /**
     * The token that identifies the batch of results that you want to see. For example, you submit
     * a ListOfferings request with MaxResults set at 5. The service returns the first batch of
     * results (up to 5) and a NextToken value. To see the next batch of results, you can submit the
     * ListOfferings request a second time and specify the NextToken value.
     */
    nextToken?: string;
  };

  export class ListOfferingsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListOfferingsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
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

  export type PurchaseOfferingRequest = {
    /** The Amazon Resource Name (ARN) of the offering. */
    offeringArn: string;
    body?: V1OfferingsRequest;
  };

  export class PurchaseOfferingError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PurchaseOfferingError> = [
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
