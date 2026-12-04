# Background download prototype

Type: prototype

Status: open

## Question

Does the design of ADR-0015 work on a phone?

- Does a download continue after the app is closed, with only the foreground service keeping the
  process alive?
- What happens to the download queue when Android 15 ends a `dataSync` service at its time limit?
- Does `expo/fetch` give the status, headers and body of a failed response, and does it wait out the
  server's preparation time?
- What does the user see without the notification permission?

Affects: the downloads spec and ADR-0015.
