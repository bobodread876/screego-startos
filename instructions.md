# Share a screen

Use a trusted local network where the browsers can reach each other. This package has no relay. Guest Wi-Fi isolation, some firewalls and remote connections may stop video from reaching the other person.

1. While Screego is stopped, run **Set Sharing Password** in StartOS. Save the password and give it privately to trusted participants. The username is **share**.
2. Start the service and open its HTTPS address. Use a desktop browser to share.
3. Sign in, create a room and send its link to your participant. They also sign in.
4. Choose a window or screen. Stop sharing from your browser when finished.

All participants use the same account. Anyone with the password can create rooms or join one if they know its name. Participants may see each other’s network addresses. Never use public rooms or share the password publicly. To revoke access, stop the service and run **Set Sharing Password** again. Stop active screen sharing in the browser as well.

Backups preserve the password hash. Restoring an older backup restores that older password. No live rooms, active sessions or media are backed up.
