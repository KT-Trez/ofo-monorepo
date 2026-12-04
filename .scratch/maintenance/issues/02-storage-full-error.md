# 02: Report a full disk on the server as storage full

**What to build:** when the server runs out of disk space while preparing a file, the app gets error
2026 (storage full, 507). The contract already lists it, but the server does not know it, so a full
disk looks like another error, such as a failed conversion.

**Blocked by:** None (can start immediately).

**Status:** ready-for-agent

- [ ] The server's registry has the code 2026 with status 507
- [ ] A full disk reported by `yt-dlp`, `ffmpeg` or the server itself returns it
- [ ] The contract and the server's registry list the same codes
