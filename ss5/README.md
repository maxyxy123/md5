# Auth Security Lab
Node.js 18+, Express, MongoDB. Local development only.

## Run (PowerShell)
1. Start Docker Desktop.
2. `docker compose up -d`
3. `npm install`
4. `npm run setup` (generates .env with random secrets)
5. `npm run dev`

Import postman/Auth.postman_collection.json into Postman. Send Register (201), Login (200), Profile (200), Profile without token (401), Refresh (200), Logout (200), Refresh again (401). Finally send Wrong password repeatedly until 429; the successful login also counts toward the five requests. Restart the server to reset the in-memory limiter for local testing. To test expiry, set JWT_ACCESS_EXPIRES_IN=10s, restart, login, wait 11 seconds, profile (401), refresh (200), profile (200). Restore 15m afterward.

Submission: source, .env.example, README, Postman collection, screenshots of server startup and responses. Never submit .env or node_modules. Mask tokens in shared screenshots. Logout revokes refresh token only; existing access tokens remain valid until expiry. Refresh tokens are hashed in MongoDB; no rotation is implemented because the exercise only requires issuing a new access token. Production needs HTTPS, secure token storage, authenticated MongoDB, shared rate-limit store, and additional hardening.
