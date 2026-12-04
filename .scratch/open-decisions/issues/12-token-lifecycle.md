# Token lifecycle

Type: grilling

Status: resolved

## Question

The requirements say that the token is generated on the server's first start. Today the owner puts
it in an environment variable.

- Is generating it still wanted?
- If so, where is it stored, and how does the owner read it?
- What does the owner do after losing it?

Affects: the server token spec.

## Answer

The owner keeps setting the token in the `AUTH_TOKEN` environment variable. The server does not
generate or store one. A lost token is read from the `.env` file or replaced.
