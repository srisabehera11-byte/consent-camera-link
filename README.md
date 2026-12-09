# Consent Camera Link (starter project)

A small Node.js + Socket.IO + WebRTC demo for a **consensual** live camera/microphone session.

## What it does
- Host creates a one-time session link.
- Guest opens the link and sees a clear explanation of live camera/microphone sharing.
- Guest must tick an agreement checkbox, press **Agree and start sharing**, and grant the browser's camera/microphone permissions.
- Host can view the live stream and optionally record the received stream locally in the browser, then download a WebM file.
- Guest can stop sharing at any time.

## Run locally
1. Install Node.js 18 or newer.
2. Unzip this project and open a terminal in this folder.
3. Run:
   ```bash
   npm install
   npm start
   ```
4. Open `http://localhost:3000`.

For testing with another person on a different device, deploy this app to a hosting provider that supports Node.js and WebSockets, and use HTTPS. Camera/microphone access generally requires HTTPS (localhost is allowed for local testing).

## Important deployment notes
- This is a starter/demo, not a hardened production service.
- Session IDs are random, but links are bearer links: anyone who receives the link may attempt to join. Share privately and end sessions after use.
- Add authentication, rate limiting, session expiry, abuse reporting, and secure operational logging before public use.
- WebRTC media is peer-to-peer and protected in transit by WebRTC encryption. The signaling server does not receive the media stream.
- The host-side recording is initiated by the host and saved on the host's device. Tell the guest before recording and obtain their agreement.
- Browser permission prompts are controlled by the browser and cannot be bypassed.
- This demo supports one host and one guest per session.
