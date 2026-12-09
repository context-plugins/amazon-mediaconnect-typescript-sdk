<!-- Generated file — do not edit; regenerated with the SDK. -->

# RouteroutputApi — operations

Accessor: `client.routeroutputApi` · Source: `src/resources/routeroutput-api.ts` · 10 operations · Request and error types: namespace `RouteroutputApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mediaconnect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchGetRouterOutput2

- **Signature**: `batchGetRouterOutput2(request: RouteroutputApi.BatchGetRouterOutput2Request, options?: RequestOptions): ApiPromise<BatchGetRouterOutputResponse, RouteroutputApi.BatchGetRouterOutput2Error>`
- **Wire**: `GET /v1/routerOutputs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BatchGetRouterOutputResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `RouteroutputApi.BatchGetRouterOutput2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RouteroutputApi.BatchGetRouterOutput2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `arns` | `query` | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchGetRouterOutputResponse` | `batchGetRouterOutputResponseSchema` | `src/models/batch-get-router-output-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### createRouterOutput

- **Signature**: `createRouterOutput(request?: RouteroutputApi.CreateRouterOutputRequest, options?: RequestOptions): ApiPromise<CreateRouterOutputResponse, RouteroutputApi.CreateRouterOutputError>`
- **Wire**: `POST /v1/routerOutput`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateRouterOutputResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `RouteroutputApi.CreateRouterOutputError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"routerOutputServiceQuotaExceededException"` [420] `RouterOutputServiceQuotaExceededException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RouteroutputApi.CreateRouterOutputRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V1RouterOutputRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1RouterOutputRequest` | `v1RouterOutputRequestSchema` | `src/models/v1-router-output-request.ts` |
| `CreateRouterOutputResponse` | `createRouterOutputResponseSchema` | `src/models/create-router-output-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `RouterOutputServiceQuotaExceededException` | `routerOutputServiceQuotaExceededExceptionSchema` | `src/models/router-output-service-quota-exceeded-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### deleteRouterOutput

- **Signature**: `deleteRouterOutput(request: RouteroutputApi.DeleteRouterOutputRequest, options?: RequestOptions): ApiPromise<DeleteRouterOutputResponse, RouteroutputApi.DeleteRouterOutputError>`
- **Wire**: `DELETE /v1/routerOutput/{Arn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteRouterOutputResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `RouteroutputApi.DeleteRouterOutputError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RouteroutputApi.DeleteRouterOutputRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `arn` | `path` | `Arn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteRouterOutputResponse` | `deleteRouterOutputResponseSchema` | `src/models/delete-router-output-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### getRouterOutput

- **Signature**: `getRouterOutput(request: RouteroutputApi.GetRouterOutputRequest, options?: RequestOptions): ApiPromise<GetRouterOutputResponse, RouteroutputApi.GetRouterOutputError>`
- **Wire**: `GET /v1/routerOutput/{Arn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetRouterOutputResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `RouteroutputApi.GetRouterOutputError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RouteroutputApi.GetRouterOutputRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `arn` | `path` | `Arn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetRouterOutputResponse` | `getRouterOutputResponseSchema` | `src/models/get-router-output-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listRouterOutputs2

- **Signature**: `listRouterOutputs2(request?: RouteroutputApi.ListRouterOutputs2Request, options?: RequestOptions): ApiPromise<ListRouterOutputsResponse, RouteroutputApi.ListRouterOutputs2Error>`
- **Wire**: `POST /v1/routerOutputs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListRouterOutputsResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `RouteroutputApi.ListRouterOutputs2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RouteroutputApi.ListRouterOutputs2Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `body` | `body` | `V1RouterOutputsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1RouterOutputsRequest` | `v1RouterOutputsRequestSchema` | `src/models/v1-router-outputs-request.ts` |
| `ListRouterOutputsResponse` | `listRouterOutputsResponseSchema` | `src/models/list-router-outputs-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### restartRouterOutput

- **Signature**: `restartRouterOutput(request: RouteroutputApi.RestartRouterOutputRequest, options?: RequestOptions): ApiPromise<RestartRouterOutputResponse, RouteroutputApi.RestartRouterOutputError>`
- **Wire**: `POST /v1/routerOutput/restart/{Arn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RestartRouterOutputResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `RouteroutputApi.RestartRouterOutputError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RouteroutputApi.RestartRouterOutputRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `arn` | `path` | `Arn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestartRouterOutputResponse` | `restartRouterOutputResponseSchema` | `src/models/restart-router-output-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### startRouterOutput

- **Signature**: `startRouterOutput(request: RouteroutputApi.StartRouterOutputRequest, options?: RequestOptions): ApiPromise<StartRouterOutputResponse, RouteroutputApi.StartRouterOutputError>`
- **Wire**: `POST /v1/routerOutput/start/{Arn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartRouterOutputResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `RouteroutputApi.StartRouterOutputError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RouteroutputApi.StartRouterOutputRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `arn` | `path` | `Arn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StartRouterOutputResponse` | `startRouterOutputResponseSchema` | `src/models/start-router-output-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### stopRouterOutput

- **Signature**: `stopRouterOutput(request: RouteroutputApi.StopRouterOutputRequest, options?: RequestOptions): ApiPromise<StopRouterOutputResponse, RouteroutputApi.StopRouterOutputError>`
- **Wire**: `POST /v1/routerOutput/stop/{Arn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StopRouterOutputResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `RouteroutputApi.StopRouterOutputError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RouteroutputApi.StopRouterOutputRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `arn` | `path` | `Arn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StopRouterOutputResponse` | `stopRouterOutputResponseSchema` | `src/models/stop-router-output-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### takeRouterInput

- **Signature**: `takeRouterInput(request: RouteroutputApi.TakeRouterInputRequest, options?: RequestOptions): ApiPromise<TakeRouterInputResponse, RouteroutputApi.TakeRouterInputError>`
- **Wire**: `PUT /v1/routerOutput/takeRouterInput/{RouterOutputArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TakeRouterInputResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `RouteroutputApi.TakeRouterInputError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RouteroutputApi.TakeRouterInputRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `routerOutputArn` | `path` | `RouterOutputArn` | `string` | yes |
| `body` | `body` | — | `V1RouterOutputTakeRouterInputRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1RouterOutputTakeRouterInputRequest` | `v1RouterOutputTakeRouterInputRequestSchema` | `src/models/v1-router-output-take-router-input-request.ts` |
| `TakeRouterInputResponse` | `takeRouterInputResponseSchema` | `src/models/take-router-input-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### updateRouterOutput

- **Signature**: `updateRouterOutput(request: RouteroutputApi.UpdateRouterOutputRequest, options?: RequestOptions): ApiPromise<UpdateRouterOutputResponse, RouteroutputApi.UpdateRouterOutputError>`
- **Wire**: `PUT /v1/routerOutput/{Arn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateRouterOutputResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `RouteroutputApi.UpdateRouterOutputError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RouteroutputApi.UpdateRouterOutputRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `arn` | `path` | `Arn` | `string` | yes |
| `body` | `body` | — | `V1RouterOutputRequestUpdateRouterOutput` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1RouterOutputRequestUpdateRouterOutput` | `v1RouterOutputRequestUpdateRouterOutputSchema` | `src/models/v1-router-output-request-update-router-output.ts` |
| `UpdateRouterOutputResponse` | `updateRouterOutputResponseSchema` | `src/models/update-router-output-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

