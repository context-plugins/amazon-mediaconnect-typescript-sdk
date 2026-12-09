<!-- Generated file — do not edit; regenerated with the SDK. -->

# DestinationendpointApi — operations

Accessor: `client.destinationendpointApi` · Source: `src/resources/destinationendpoint-api.ts` · 6 operations · Request and error types: namespace `DestinationendpointApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mediaconnect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchGetDestinationEndpoint

- **Signature**: `batchGetDestinationEndpoint(request: DestinationendpointApi.BatchGetDestinationEndpointRequest, options?: RequestOptions): ApiPromise<BatchGetDestinationEndpointResponse, DestinationendpointApi.BatchGetDestinationEndpointApiError>`
- **Wire**: `GET /v1/destinationEndpoints`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BatchGetDestinationEndpointResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `DestinationendpointApi.BatchGetDestinationEndpointApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DestinationendpointApi.BatchGetDestinationEndpointRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `arns` | `query` | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchGetDestinationEndpointResponse` | `batchGetDestinationEndpointResponseSchema` | `src/models/batch-get-destination-endpoint-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### deregisterDestinationEndpoint

- **Signature**: `deregisterDestinationEndpoint(request: DestinationendpointApi.DeregisterDestinationEndpointRequest, options?: RequestOptions): ApiPromise<DeregisterDestinationEndpointResponse, DestinationendpointApi.DeregisterDestinationEndpointError>`
- **Wire**: `DELETE /v1/destinationEndpoint/{Arn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeregisterDestinationEndpointResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `DestinationendpointApi.DeregisterDestinationEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DestinationendpointApi.DeregisterDestinationEndpointRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `arn` | `path` | `Arn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeregisterDestinationEndpointResponse` | `deregisterDestinationEndpointResponseSchema` | `src/models/deregister-destination-endpoint-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### getDestinationEndpoint

- **Signature**: `getDestinationEndpoint(request: DestinationendpointApi.GetDestinationEndpointRequest, options?: RequestOptions): ApiPromise<GetDestinationEndpointResponse, DestinationendpointApi.GetDestinationEndpointError>`
- **Wire**: `GET /v1/destinationEndpoint/{Arn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDestinationEndpointResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `DestinationendpointApi.GetDestinationEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DestinationendpointApi.GetDestinationEndpointRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `arn` | `path` | `Arn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDestinationEndpointResponse` | `getDestinationEndpointResponseSchema` | `src/models/get-destination-endpoint-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listDestinationEndpoints

- **Signature**: `listDestinationEndpoints(request?: DestinationendpointApi.ListDestinationEndpointsRequest, options?: RequestOptions): ApiPromise<ListDestinationEndpointsResponse, DestinationendpointApi.ListDestinationEndpointsError>`
- **Wire**: `POST /v1/destinationEndpoints`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListDestinationEndpointsResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `DestinationendpointApi.ListDestinationEndpointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DestinationendpointApi.ListDestinationEndpointsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `body` | `body` | `V1DestinationEndpointsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1DestinationEndpointsRequest` | `v1DestinationEndpointsRequestSchema` | `src/models/v1-destination-endpoints-request.ts` |
| `ListDestinationEndpointsResponse` | `listDestinationEndpointsResponseSchema` | `src/models/list-destination-endpoints-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### registerDestinationEndpoint

- **Signature**: `registerDestinationEndpoint(request?: DestinationendpointApi.RegisterDestinationEndpointRequest, options?: RequestOptions): ApiPromise<RegisterDestinationEndpointResponse, DestinationendpointApi.RegisterDestinationEndpointError>`
- **Wire**: `POST /v1/destinationEndpoint`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RegisterDestinationEndpointResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `DestinationendpointApi.RegisterDestinationEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"destinationEndpointServiceQuotaExceededException"` [420] `DestinationEndpointServiceQuotaExceededException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DestinationendpointApi.RegisterDestinationEndpointRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V1DestinationEndpointRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1DestinationEndpointRequest` | `v1DestinationEndpointRequestSchema` | `src/models/v1-destination-endpoint-request.ts` |
| `RegisterDestinationEndpointResponse` | `registerDestinationEndpointResponseSchema` | `src/models/register-destination-endpoint-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `DestinationEndpointServiceQuotaExceededException` | `destinationEndpointServiceQuotaExceededExceptionSchema` | `src/models/destination-endpoint-service-quota-exceeded-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### updateDestinationEndpoint

- **Signature**: `updateDestinationEndpoint(request: DestinationendpointApi.UpdateDestinationEndpointRequest, options?: RequestOptions): ApiPromise<UpdateDestinationEndpointResponse, DestinationendpointApi.UpdateDestinationEndpointError>`
- **Wire**: `PUT /v1/destinationEndpoint/{Arn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateDestinationEndpointResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `DestinationendpointApi.UpdateDestinationEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DestinationendpointApi.UpdateDestinationEndpointRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `arn` | `path` | `Arn` | `string` | yes |
| `body` | `body` | — | `V1DestinationEndpointRequestUpdateDestinationEndpoint` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1DestinationEndpointRequestUpdateDestinationEndpoint` | `v1DestinationEndpointRequestUpdateDestinationEndpointSchema` | `src/models/v1-destination-endpoint-request-update-destination-endpoint.ts` |
| `UpdateDestinationEndpointResponse` | `updateDestinationEndpointResponseSchema` | `src/models/update-destination-endpoint-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

