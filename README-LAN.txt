SAMURAI DUEL — PC + ANDROID LAN CO-OP PROTOTYPE

WHAT THIS BUILD DOES
- The same HTML game runs on desktop and Android browsers.
- Either device can run the LAN relay server.
- Players on the same Wi-Fi / mobile hotspot join the same room.
- Remote samurai position, facing, walk/run animation state, stance, health display state,
  and basic light/heavy attack animation events are relayed.

IMPORTANT LIMITATION
This is an early LAN networking prototype. It does NOT yet synchronize enemy AI,
combat damage, enemy health, story progression, inventory ownership, or authoritative
match state. Both clients currently run their own local enemies/combat. Do not treat it
as a finished co-op campaign yet.

PC HOST SETUP
1. Install Node.js LTS.
2. Extract this ZIP into a folder.
3. Open a terminal in that folder and run: npm install
4. Run: npm start
5. Allow Node.js through the private-network firewall prompt.
6. Find the host PC's local IPv4 address (for example 192.168.1.20).
7. On both devices open: http://192.168.1.20:8765/
8. In the game's LAN panel enter 192.168.1.20 and the same room name, then tap Connect.

ANDROID HOST SETUP
1. Install Termux from its official F-Droid/GitHub distribution.
2. Copy/extract this folder into Termux accessible storage, or place the files in a Termux folder.
3. In Termux run:
   pkg update
   pkg install nodejs-lts
   cd /path/to/samurai-duel-folder
   npm install
   node server.js
4. Find the Android device's hotspot/Wi-Fi IP in Android network details.
5. On both devices open http://ANDROID-LAN-IP:8765/ and connect to that IP in the LAN panel.

HOTSPOT NOTES
- Both devices must be on the same local network.
- If Android hotspot client isolation is enabled, devices may not see each other; try a normal
  Wi-Fi router or disable client isolation if the phone offers that setting.
- Do not use 127.0.0.1 on the other device; use the server device's LAN IP.
- Port 8765 must be allowed on the host firewall.

ROOM
Both players must use the exact same room name. The default is SAMURAI.

This relay server is intended for a trusted private LAN. It has no account system or encryption.
