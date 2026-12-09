import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Bridges } from "./resources/bridges.js";
import { DestinationendpointApi } from "./resources/destinationendpoint-api.js";
import { Entitlements } from "./resources/entitlements.js";
import { Flows } from "./resources/flows.js";
import { GatewayInstances } from "./resources/gateway-instances.js";
import { Gateways } from "./resources/gateways.js";
import { Mediastreams } from "./resources/mediastreams.js";
import { Offerings } from "./resources/offerings.js";
import { Operations } from "./resources/operations.js";
import { Outputs } from "./resources/outputs.js";
import { Reservations } from "./resources/reservations.js";
import { RouterinputApi } from "./resources/routerinput-api.js";
import { RouternetworkinterfaceApi } from "./resources/routernetworkinterface-api.js";
import { RouteroutputApi } from "./resources/routeroutput-api.js";
import { SourceApi } from "./resources/source-api.js";
import { SourceendpointApi } from "./resources/sourceendpoint-api.js";
import { Sources } from "./resources/sources.js";
import { Tags } from "./resources/tags.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS MediaConnect. 12 operation(s).
 */
export class AmazonMediaconnectClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #bridges?: Bridges;
  #destinationendpointApi?: DestinationendpointApi;
  #entitlements?: Entitlements;
  #flows?: Flows;
  #gatewayInstances?: GatewayInstances;
  #gateways?: Gateways;
  #mediastreams?: Mediastreams;
  #offerings?: Offerings;
  #operations?: Operations;
  #outputs?: Outputs;
  #reservations?: Reservations;
  #routerinputApi?: RouterinputApi;
  #routernetworkinterfaceApi?: RouternetworkinterfaceApi;
  #routeroutputApi?: RouteroutputApi;
  #sourceApi?: SourceApi;
  #sourceendpointApi?: SourceendpointApi;
  #sources?: Sources;
  #tags?: Tags;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_MEDIACONNECT_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonMediaconnectClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get bridges(): Bridges {
    return (this.#bridges ??= new Bridges(this.#rawClient, this.#servers, this.#auth));
  }

  get destinationendpointApi(): DestinationendpointApi {
    return (this.#destinationendpointApi ??= new DestinationendpointApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get entitlements(): Entitlements {
    return (this.#entitlements ??= new Entitlements(this.#rawClient, this.#servers, this.#auth));
  }

  get flows(): Flows {
    return (this.#flows ??= new Flows(this.#rawClient, this.#servers, this.#auth));
  }

  get gatewayInstances(): GatewayInstances {
    return (this.#gatewayInstances ??= new GatewayInstances(this.#rawClient, this.#servers, this.#auth));
  }

  get gateways(): Gateways {
    return (this.#gateways ??= new Gateways(this.#rawClient, this.#servers, this.#auth));
  }

  get mediastreams(): Mediastreams {
    return (this.#mediastreams ??= new Mediastreams(this.#rawClient, this.#servers, this.#auth));
  }

  get offerings(): Offerings {
    return (this.#offerings ??= new Offerings(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get outputs(): Outputs {
    return (this.#outputs ??= new Outputs(this.#rawClient, this.#servers, this.#auth));
  }

  get reservations(): Reservations {
    return (this.#reservations ??= new Reservations(this.#rawClient, this.#servers, this.#auth));
  }

  get routerinputApi(): RouterinputApi {
    return (this.#routerinputApi ??= new RouterinputApi(this.#rawClient, this.#servers, this.#auth));
  }

  get routernetworkinterfaceApi(): RouternetworkinterfaceApi {
    return (this.#routernetworkinterfaceApi ??= new RouternetworkinterfaceApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get routeroutputApi(): RouteroutputApi {
    return (this.#routeroutputApi ??= new RouteroutputApi(this.#rawClient, this.#servers, this.#auth));
  }

  get sourceApi(): SourceApi {
    return (this.#sourceApi ??= new SourceApi(this.#rawClient, this.#servers, this.#auth));
  }

  get sourceendpointApi(): SourceendpointApi {
    return (this.#sourceendpointApi ??= new SourceendpointApi(this.#rawClient, this.#servers, this.#auth));
  }

  get sources(): Sources {
    return (this.#sources ??= new Sources(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }
}
