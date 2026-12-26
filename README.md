# Screego for StartOS

A direct screen-sharing room on a trusted network. Screego helps two or more browsers find one another. Unlike a meeting server, it does not record screens or relay video.

Built from [Screego 1.12.6](https://github.com/screego/server/tree/4ae5f443190be0ffa192a950531cf0aef646162b). The StartOS patch requires authentication for signaling, uses direct WebRTC peer connections, drops the TURN service, and protects session cookies over HTTPS. The web client and server dependencies have been updated. See service.patch for all source changes, dated 2026-12-26.

The package keeps a bcrypt hash in the backed-up StartOS volume. Password rotation is available only while stopped. Sessions expire after one hour or when the server restarts. Screen sharing is peer to peer and can reveal each participant’s network address. Only share the password with trusted people.

See [instructions](instructions.md), [build notes](UPDATING.md), [GPLv3](LICENSE), [third-party notices](notices/) and [security reporting](SECURITY.md).
