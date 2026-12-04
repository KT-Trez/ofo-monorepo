# Records get a UUIDv7 generated on the client

Devices create records offline, so identifiers cannot come from a server or an auto-increment
column. Every shared record gets a UUIDv7 from the app: devices do not collide, and the time-ordered
prefix suits the indexes.

The generator is our own (`packages/database/src/core/uid.ts`) and requires a source of secure
random bytes as an argument. Hermes has no Web Crypto, so the Expo driver passes `getRandomValues`
from `expo-crypto`, and another platform passes its own.
