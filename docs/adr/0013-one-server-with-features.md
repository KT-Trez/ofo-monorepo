# One server program with features switched on by configuration

The media server runs at home and the sync server may run publicly, but both are the same NestJS
program with the `media` and `sync` features enabled separately. One deployment can be either or
both. The app keeps a separate address for each and asks `GET /v4/server` what is enabled there.
Configuration comes from environment variables and is validated at startup, so a wrong combination
stops the server from starting.

Identity in phase 2 comes from an external OpenID Connect provider. The server only verifies tokens
and stores no passwords or accounts. The provider is not chosen yet.

## Consequences

- Endpoints of a disabled feature answer `404` with code 1003.
- `sync` requires `AUTH_MODE=oidc`. Both are rejected at startup until phase 2 implements them.
