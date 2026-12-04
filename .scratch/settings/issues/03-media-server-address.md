# 03: Media server address

**What to build:** the user enters the address of the media server, and the app checks it with the
server information operation and says what is wrong. The address is saved even when the server does
not answer, because the user may be away from home. It also works in the release build, where
Android blocks plain HTTP by default.

**Blocked by:** 01

**Status:** resolved

- [x] An address without a scheme, such as `192.168.1.10:8080`, is accepted as `http://`
- [x] Text that is not an address is rejected with a message and not saved
- [x] When the server does not answer, the address is saved and a warning is shown
- [x] The user is told when the media feature is off on the server
- [x] The user is told when the server requires authentication, which the app does not support yet
- [x] A working server is confirmed, and the address survives a restart
- [x] The release build can reach a server over plain HTTP. The owner is told that the app has to be
      rebuilt, if possible together with maintenance issue 01, which uses the same Expo plugin
- [x] Accepting and rejecting addresses and each result of the check are tested without a network

## Comments

- Each result was checked on an emulator against fake servers. Plain HTTP in the release build was
  checked only in the generated Android configuration; the owner still has to build and install it.
- Besides the results above, the app tells when something other than an OFO server answers.
- The design also has a token field, which belongs to the server token spec, and shows a toast after
  saving. The result of the check is shown in the sheet instead, because it can ask for a
  correction.
- The code is in `apps/mobile/src/media-server/`.
