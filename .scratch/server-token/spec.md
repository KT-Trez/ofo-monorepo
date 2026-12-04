# Protect the media server with a token

Status: ready-for-agent

Phase: 1.5

## Problem Statement

In phase 1 anyone on the home network can use the media server.

## Solution

The server can require a shared token. The user enters it in the app's settings next to the server's
address, and the app sends it with every request.

## User Stories

1. As the server's owner, I want to require a token, so that only my devices use the server.
2. As the server's owner, I want to set the token in the server's environment, so that I can always
   read or replace it.
3. As the server's owner, I want the server to refuse to start without a token when one is required,
   so that it is never open by mistake.
4. As a listener, I want to enter the token next to the server's address, so that the app can
   connect.
5. As a listener, I want the app to tell me that a server needs a token, so that I know why it does
   not work.
6. As a listener, I want a clear message when the token is wrong, so that I can correct it.

## Implementation Decisions

- The server accepts the token in the bearer authorization header and compares it in constant time.
  This part and the startup check are implemented.
- The server information operation stays public, so the app can learn the authentication mode first.
- The owner sets the token in an environment variable. The server neither generates nor stores one.
  The example configuration shows how to generate it.
- What is missing is the app's side: the field in the settings, sending the token and the messages.
- A wrong or missing token gives error 1001.

## Testing Decisions

- A good test calls the server with and without the token and checks the answer.
- Seam: the HTTP interface of the server. Prior art: the authentication guard tests.

## Out of Scope

- Accounts, several tokens, access from outside the home network.
