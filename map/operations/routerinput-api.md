<!-- Generated file — do not edit; regenerated with the SDK. -->

# RouterinputApi — operations

Accessor: `client.routerinputApi` · Source: `src/resources/routerinput-api.ts` · 9 operations · Request and error types: namespace `RouterinputApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mediaconnect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchGetRouterInput2

- **Signature**: `batchGetRouterInput2(request: RouterinputApi.BatchGetRouterInput2Request, options?: RequestOptions): ApiPromise<BatchGetRouterInputResponse, RouterinputApi.BatchGetRouterInput2Error>`
- **Wire**: `GET /v1/routerInputs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BatchGetRouterInputResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `RouterinputApi.BatchGetRouterInput2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RouterinputApi.BatchGetRouterInput2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `arns` | `query` | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchGetRouterInputResponse` | `batchGetRouterInputResponseSchema` | `src/models/batch-get-router-input-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### createRouterInput

- **Signature**: `createRouterInput(request?: RouterinputApi.CreateRouterInputRequest, options?: RequestOptions): ApiPromise<CreateRouterInputResponse, RouterinputApi.CreateRouterInputError>`
- **Wire**: `POST /v1/routerInput`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateRouterInputResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `RouterinputApi.CreateRouterInputError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"routerInputServiceQuotaExceededException"` [420] `RouterInputServiceQuotaExceededException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RouterinputApi.CreateRouterInputRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V1RouterInputRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1RouterInputRequest` | `v1RouterInputRequestSchema` | `src/models/v1-router-input-request.ts` |
| `CreateRouterInputResponse` | `createRouterInputResponseSchema` | `src/models/create-router-input-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `RouterInputServiceQuotaExceededException` | `routerInputServiceQuotaExceededExceptionSchema` | `src/models/router-input-service-quota-exceeded-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### deleteRouterInput

- **Signature**: `deleteRouterInput(request: RouterinputApi.DeleteRouterInputRequest, options?: RequestOptions): ApiPromise<DeleteRouterInputResponse, RouterinputApi.DeleteRouterInputError>`
- **Wire**: `DELETE /v1/routerInput/{Arn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteRouterInputResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `RouterinputApi.DeleteRouterInputError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RouterinputApi.DeleteRouterInputRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `arn` | `path` | `Arn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteRouterInputResponse` | `deleteRouterInputResponseSchema` | `src/models/delete-router-input-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### getRouterInput

- **Signature**: `getRouterInput(request: RouterinputApi.GetRouterInputRequest, options?: RequestOptions): ApiPromise<GetRouterInputResponse, RouterinputApi.GetRouterInputError>`
- **Wire**: `GET /v1/routerInput/{Arn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetRouterInputResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `RouterinputApi.GetRouterInputError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RouterinputApi.GetRouterInputRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `arn` | `path` | `Arn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetRouterInputResponse` | `getRouterInputResponseSchema` | `src/models/get-router-input-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listRouterInputs2

- **Signature**: `listRouterInputs2(request?: RouterinputApi.ListRouterInputs2Request, options?: RequestOptions): ApiPromise<ListRouterInputsResponse, RouterinputApi.ListRouterInputs2Error>`
- **Wire**: `POST /v1/routerInputs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListRouterInputsResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `RouterinputApi.ListRouterInputs2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RouterinputApi.ListRouterInputs2Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `body` | `body` | `V1RouterInputsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1RouterInputsRequest` | `v1RouterInputsRequestSchema` | `src/models/v1-router-inputs-request.ts` |
| `ListRouterInputsResponse` | `listRouterInputsResponseSchema` | `src/models/list-router-inputs-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### restartRouterInput

- **Signature**: `restartRouterInput(request: RouterinputApi.RestartRouterInputRequest, options?: RequestOptions): ApiPromise<RestartRouterInputResponse, RouterinputApi.RestartRouterInputError>`
- **Wire**: `POST /v1/routerInput/restart/{Arn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RestartRouterInputResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `RouterinputApi.RestartRouterInputError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RouterinputApi.RestartRouterInputRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `arn` | `path` | `Arn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestartRouterInputResponse` | `restartRouterInputResponseSchema` | `src/models/restart-router-input-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### startRouterInput

- **Signature**: `startRouterInput(request: RouterinputApi.StartRouterInputRequest, options?: RequestOptions): ApiPromise<StartRouterInputResponse, RouterinputApi.StartRouterInputError>`
- **Wire**: `POST /v1/routerInput/start/{Arn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartRouterInputResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `RouterinputApi.StartRouterInputError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RouterinputApi.StartRouterInputRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `arn` | `path` | `Arn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StartRouterInputResponse` | `startRouterInputResponseSchema` | `src/models/start-router-input-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### stopRouterInput

- **Signature**: `stopRouterInput(request: RouterinputApi.StopRouterInputRequest, options?: RequestOptions): ApiPromise<StopRouterInputResponse, RouterinputApi.StopRouterInputError>`
- **Wire**: `POST /v1/routerInput/stop/{Arn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StopRouterInputResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `RouterinputApi.StopRouterInputError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RouterinputApi.StopRouterInputRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `arn` | `path` | `Arn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StopRouterInputResponse` | `stopRouterInputResponseSchema` | `src/models/stop-router-input-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### updateRouterInput

- **Signature**: `updateRouterInput(request: RouterinputApi.UpdateRouterInputRequest, options?: RequestOptions): ApiPromise<UpdateRouterInputResponse, RouterinputApi.UpdateRouterInputError>`
- **Wire**: `PUT /v1/routerInput/{Arn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateRouterInputResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `RouterinputApi.UpdateRouterInputError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RouterinputApi.UpdateRouterInputRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `arn` | `path` | `Arn` | `string` | yes |
| `body` | `body` | — | `V1RouterInputRequestUpdateRouterInput` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1RouterInputRequestUpdateRouterInput` | `v1RouterInputRequestUpdateRouterInputSchema` | `src/models/v1-router-input-request-update-router-input.ts` |
| `UpdateRouterInputResponse` | `updateRouterInputResponseSchema` | `src/models/update-router-input-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

