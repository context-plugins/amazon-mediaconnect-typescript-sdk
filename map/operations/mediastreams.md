<!-- Generated file — do not edit; regenerated with the SDK. -->

# Mediastreams — operations

Accessor: `client.mediastreams` · Source: `src/resources/mediastreams.ts` · 3 operations · Request and error types: namespace `Mediastreams`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mediaconnect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addFlowMediaStreams2

- **Signature**: `addFlowMediaStreams2(request: Mediastreams.AddFlowMediaStreams2Request, options?: RequestOptions): ApiPromise<AddFlowMediaStreamsResponse, Mediastreams.AddFlowMediaStreams2Error>`
- **Wire**: `POST /v1/flows/{FlowArn}/mediaStreams`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AddFlowMediaStreamsResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Mediastreams.AddFlowMediaStreams2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Mediastreams.AddFlowMediaStreams2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `flowArn` | `path` | `FlowArn` | `string` | yes |
| `body` | `body` | — | `V1FlowsMediaStreamsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1FlowsMediaStreamsRequest` | `v1FlowsMediaStreamsRequestSchema` | `src/models/v1-flows-media-streams-request.ts` |
| `AddFlowMediaStreamsResponse` | `addFlowMediaStreamsResponseSchema` | `src/models/add-flow-media-streams-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### removeFlowMediaStream2

- **Signature**: `removeFlowMediaStream2(request: Mediastreams.RemoveFlowMediaStream2Request, options?: RequestOptions): ApiPromise<RemoveFlowMediaStreamResponse, Mediastreams.RemoveFlowMediaStream2Error>`
- **Wire**: `DELETE /v1/flows/{FlowArn}/mediaStreams/{MediaStreamName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RemoveFlowMediaStreamResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Mediastreams.RemoveFlowMediaStream2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Mediastreams.RemoveFlowMediaStream2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `flowArn` | `path` | `FlowArn` | `string` | yes |
| `mediaStreamName` | `path` | `MediaStreamName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RemoveFlowMediaStreamResponse` | `removeFlowMediaStreamResponseSchema` | `src/models/remove-flow-media-stream-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### updateFlowMediaStream2

- **Signature**: `updateFlowMediaStream2(request: Mediastreams.UpdateFlowMediaStream2Request, options?: RequestOptions): ApiPromise<UpdateFlowMediaStreamResponse, Mediastreams.UpdateFlowMediaStream2Error>`
- **Wire**: `PUT /v1/flows/{FlowArn}/mediaStreams/{MediaStreamName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateFlowMediaStreamResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Mediastreams.UpdateFlowMediaStream2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Mediastreams.UpdateFlowMediaStream2Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `flowArn` | `path` | `FlowArn` | `string` | yes |
| `mediaStreamName` | `path` | `MediaStreamName` | `string` | yes |
| `body` | `body` | — | `V1FlowsMediaStreamsRequestUpdateFlowMediaStream` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1FlowsMediaStreamsRequestUpdateFlowMediaStream` | `v1FlowsMediaStreamsRequestUpdateFlowMediaStreamSchema` | `src/models/v1-flows-media-streams-request-update-flow-media-stream.ts` |
| `UpdateFlowMediaStreamResponse` | `updateFlowMediaStreamResponseSchema` | `src/models/update-flow-media-stream-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

