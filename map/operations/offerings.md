<!-- Generated file — do not edit; regenerated with the SDK. -->

# Offerings — operations

Accessor: `client.offerings` · Source: `src/resources/offerings.ts` · 3 operations · Request and error types: namespace `Offerings`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mediaconnect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeOffering

- **Signature**: `describeOffering(request: Offerings.DescribeOfferingRequest, options?: RequestOptions): ApiPromise<DescribeOfferingResponse, Offerings.DescribeOfferingError>`
- **Wire**: `GET /v1/offerings/{OfferingArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeOfferingResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Offerings.DescribeOfferingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Offerings.DescribeOfferingRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `offeringArn` | `path` | `OfferingArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeOfferingResponse` | `describeOfferingResponseSchema` | `src/models/describe-offering-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listOfferings

- **Signature**: `listOfferings(request?: Offerings.ListOfferingsRequest, options?: RequestOptions): ApiPromise<ListOfferingsResponse, Offerings.ListOfferingsError>`
- **Wire**: `GET /v1/offerings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListOfferingsResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Offerings.ListOfferingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Offerings.ListOfferingsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListOfferingsResponse` | `listOfferingsResponseSchema` | `src/models/list-offerings-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### purchaseOffering

- **Signature**: `purchaseOffering(request: Offerings.PurchaseOfferingRequest, options?: RequestOptions): ApiPromise<PurchaseOfferingResponse, Offerings.PurchaseOfferingError>`
- **Wire**: `POST /v1/offerings/{OfferingArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PurchaseOfferingResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Offerings.PurchaseOfferingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Offerings.PurchaseOfferingRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `offeringArn` | `path` | `OfferingArn` | `string` | yes |
| `body` | `body` | — | `V1OfferingsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1OfferingsRequest` | `v1OfferingsRequestSchema` | `src/models/v1-offerings-request.ts` |
| `PurchaseOfferingResponse` | `purchaseOfferingResponseSchema` | `src/models/purchase-offering-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

