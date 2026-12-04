# 07: Test media server for the Maestro flows

**What to build:** a small server that answers the media operations with fixed search results, a
cover and a short audio file, so that the Maestro flows do not depend on YouTube. The owner can
start it with one command and point the app at it.

**Blocked by:** None (can start immediately). The search flow is the first to need it.

**Status:** ready-for-agent

- [ ] Server information, search, audio and cover answer as the contract describes
- [ ] The results and files are always the same
- [ ] The app on an emulator or phone can use it as its media server
- [ ] The way to start it is written down next to the flows
