<!-- Generated file — do not edit; regenerated with the SDK. -->

# SourceendpointApi — operations

Accessor: `client.sourceendpointApi` · Source: `src/resources/sourceendpoint-api.ts` · 6 operations · Request and error types: namespace `SourceendpointApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mediaconnect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchGetSourceEndpoint2

- **Signature**: `batchGetSourceEndpoint2(request: SourceendpointApi.BatchGetSourceEndpoint2Request, options?: RequestOptions): ApiPromise<BatchGetSourceEndpointResponse, SourceendpointApi.BatchGetSourceEndpoint2Error>`
- **Wire**: `GET /v1/sourceEndpoints`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BatchGetSourceEndpointResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `SourceendpointApi.BatchGetSourceEndpoint2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SourceendpointApi.BatchGetSourceEndpoint2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `arns` | `query` | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchGetSourceEndpointResponse` | `batchGetSourceEndpointResponseSchema` | `src/models/batch-get-source-endpoint-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### deregisterSourceEndpoint

- **Signature**: `deregisterSourceEndpoint(request: SourceendpointApi.DeregisterSourceEndpointRequest, options?: RequestOptions): ApiPromise<DeregisterSourceEndpointResponse, SourceendpointApi.DeregisterSourceEndpointError>`
- **Wire**: `DELETE /v1/sourceEndpoint/{Arn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeregisterSourceEndpointResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `SourceendpointApi.DeregisterSourceEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SourceendpointApi.DeregisterSourceEndpointRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `arn` | `path` | `Arn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeregisterSourceEndpointResponse` | `deregisterSourceEndpointResponseSchema` | `src/models/deregister-source-endpoint-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### getSourceEndpoint

- **Signature**: `getSourceEndpoint(request: SourceendpointApi.GetSourceEndpointRequest, options?: RequestOptions): ApiPromise<GetSourceEndpointResponse, SourceendpointApi.GetSourceEndpointError>`
- **Wire**: `GET /v1/sourceEndpoint/{Arn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSourceEndpointResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `SourceendpointApi.GetSourceEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SourceendpointApi.GetSourceEndpointRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `arn` | `path` | `Arn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSourceEndpointResponse` | `getSourceEndpointResponseSchema` | `src/models/get-source-endpoint-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listSourceEndpoints2

- **Signature**: `listSourceEndpoints2(request?: SourceendpointApi.ListSourceEndpoints2Request, options?: RequestOptions): ApiPromise<ListSourceEndpointsResponse, SourceendpointApi.ListSourceEndpoints2Error>`
- **Wire**: `POST /v1/sourceEndpoints`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListSourceEndpointsResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `SourceendpointApi.ListSourceEndpoints2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SourceendpointApi.ListSourceEndpoints2Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `body` | `body` | `V1SourceEndpointsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1SourceEndpointsRequest` | `v1SourceEndpointsRequestSchema` | `src/models/v1-source-endpoints-request.ts` |
| `ListSourceEndpointsResponse` | `listSourceEndpointsResponseSchema` | `src/models/list-source-endpoints-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### registerSourceEndpoint

- **Signature**: `registerSourceEndpoint(request?: SourceendpointApi.RegisterSourceEndpointRequest, options?: RequestOptions): ApiPromise<RegisterSourceEndpointResponse, SourceendpointApi.RegisterSourceEndpointError>`
- **Wire**: `POST /v1/sourceEndpoint`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RegisterSourceEndpointResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `SourceendpointApi.RegisterSourceEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"sourceEndpointServiceQuotaExceededException"` [420] `SourceEndpointServiceQuotaExceededException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SourceendpointApi.RegisterSourceEndpointRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V1SourceEndpointRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1SourceEndpointRequest` | `v1SourceEndpointRequestSchema` | `src/models/v1-source-endpoint-request.ts` |
| `RegisterSourceEndpointResponse` | `registerSourceEndpointResponseSchema` | `src/models/register-source-endpoint-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `SourceEndpointServiceQuotaExceededException` | `sourceEndpointServiceQuotaExceededExceptionSchema` | `src/models/source-endpoint-service-quota-exceeded-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### updateSourceEndpoint

- **Signature**: `updateSourceEndpoint(request: SourceendpointApi.UpdateSourceEndpointRequest, options?: RequestOptions): ApiPromise<UpdateSourceEndpointResponse, SourceendpointApi.UpdateSourceEndpointError>`
- **Wire**: `PUT /v1/sourceEndpoint/{Arn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateSourceEndpointResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `SourceendpointApi.UpdateSourceEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SourceendpointApi.UpdateSourceEndpointRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `arn` | `path` | `Arn` | `string` | yes |
| `body` | `body` | — | `V1SourceEndpointRequestUpdateSourceEndpoint` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1SourceEndpointRequestUpdateSourceEndpoint` | `v1SourceEndpointRequestUpdateSourceEndpointSchema` | `src/models/v1-source-endpoint-request-update-source-endpoint.ts` |
| `UpdateSourceEndpointResponse` | `updateSourceEndpointResponseSchema` | `src/models/update-source-endpoint-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

