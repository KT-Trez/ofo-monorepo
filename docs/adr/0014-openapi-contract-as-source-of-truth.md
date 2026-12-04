# The OpenAPI file is the source of truth for the API

`contract/openapi.yaml` is written by hand, and the types of both sides are generated from it with
`openapi-typescript`: `@ofo/server-client` for the app and `@ofo/server-contract` for the server.
Controllers declare `implements ControllerMethods<…>`, so a handler that does not match the contract
fails to compile. We do not generate the contract from NestJS decorators.

## Consequences

- An API change starts in the YAML file, followed by `generate` in both packages.
- Types do not validate input. Request DTOs are written by hand with `class-validator` and implement
  the contract types.
