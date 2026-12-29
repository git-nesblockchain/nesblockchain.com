# NESBLOCKCHAIN OpenID Connect Pilot

สถานะ: ระบบทดลองแยกจากเว็บไซต์จริง ไม่ใช่การรับรอง OIDC อย่างเป็นทางการ ไม่เปลี่ยน DNS, Cloudflare, ORCID เดิม หรือ production และไม่เปิด Public Port

## เริ่มบน Docker Host ที่พร้อมใช้งาน

ต้องมี Docker Compose, พื้นที่ว่าง และหน่วยความจำเพียงพอ ไม่ใช้เครื่อง C: ที่พื้นที่เต็ม เลือก host ที่มี Docker ทำงานได้จริงและพื้นที่ Docker data ที่ตรวจสอบแล้ว

PowerShell ในโฟลเดอร์นี้ (ตั้งรหัสผ่านเฉพาะเครื่อง อย่าส่งรหัสผ่านผ่านแชตหรือ commit):
```powershell
$secure = Read-Host "Keycloak admin password (unique strong password)" -AsSecureString
$env:NES_OIDC_ADMIN_PASSWORD = [System.Net.NetworkCredential]::new("", $secure).Password
try {
  docker compose config --quiet
  if ($LASTEXITCODE -ne 0) { throw "Compose configuration failed" }
  docker compose up -d
  if ($LASTEXITCODE -ne 0) { throw "Compose startup failed" }
} finally {
  Remove-Item Env:NES_OIDC_ADMIN_PASSWORD -ErrorAction SilentlyContinue
}
```

- Admin: http://127.0.0.1:8181/admin/
- Account console: http://127.0.0.1:8181/realms/nes-pilot/account/
- Issuer: http://127.0.0.1:8181/realms/nes-pilot
- Discovery: http://127.0.0.1:8181/realms/nes-pilot/.well-known/openid-configuration

Admin username default = nes-admin. Realm admin creates a separate non-admin test user only. Never use master admin for app login.

## ORCID Connect / Register (Sandbox only)

1. Verify the existing personal ORCID record rather than making duplicate accounts. Register an ORCID Sandbox public API client in https://sandbox.orcid.org/developer-tools with the exact broker redirect URI accepted by ORCID.
2. In Keycloak choose realm nes-pilot > Identity providers > OpenID Connect v1.0. Alias: orcid. Use ORCID Sandbox as the provider. Import and verify the official discovery metadata (issuer, authorization endpoint, token endpoint, JWKS, userinfo endpoint). Scope: openid. Use Authorization Code flow. Enable signature validation, JWKS and nonce validation. Use upstream PKCE S256 when supported.
3. Copy the redirect URI shown in Keycloak (typically http://127.0.0.1:8181/realms/nes-pilot/broker/orcid/endpoint). If ORCID does not accept the loopback URI, stop and arrange an approved HTTPS staging deployment. Do not substitute a guessed URI or open a public port.
4. Store the client ID and secret in the Keycloak admin configuration over the local interface; never commit them. Keep automatic account linking by email disabled; validate provider subject and require existing-account authentication for linking. An ORCID record may not provide an email; handle profile completion explicitly and do not mark an unverified email as verified.
5. Connect uses ORCID broker login; Register links to https://orcid.org/register (production) or https://sandbox.orcid.org/register (pilot). Returning users connect once a real verified ORCID account is available. Keycloak user ID can be mapped to a separate stable NES ID. Do not use an email or display name as the primary identity.

## Acceptance checks

```powershell
$d = Invoke-RestMethod 'http://127.0.0.1:8181/realms/nes-pilot/.well-known/openid-configuration'
if ($d.issuer -ne 'http://127.0.0.1:8181/realms/nes-pilot') { throw 'Issuer mismatch' }
$d | Select-Object issuer, authorization_endpoint, token_endpoint, jwks_uri
Invoke-RestMethod $d.jwks_uri | Select-Object -ExpandProperty keys | Select-Object kid,kty,alg
```

Additional required manual tests: create a local test user, log in and out through the account console, then verify sandbox ORCID login, cancellation, unknown client, invalid state/nonce and redirect URI rejection. For app clients require exact redirects, authorization-code + PKCE S256, validate issuer/audience/nonce/expiry/signature using maintained OIDC libraries. No password grant or implicit flow. Do not expose access tokens or personal data in logs.

## Production gate

Dev mode is **not** production ready. Move to supported production configuration with TLS, external durable database, protected admin access, secret management, backups, restricted exact client redirects, monitoring and security testing. Keep the original auth.nesblockchain.com flow until tests and migration approval complete. SCIM, SAML, DID/VC and external provider linking are later work; this pilot does not claim they are implemented. No paid service, no public route, no DNS change.

Sources: https://openid.net/developers/how-connect-works/ | https://info.orcid.org/ufaqs/what-is-openid/ | https://www.keycloak.org/server/containers | https://www.keycloak.org/docs/latest/server_admin/

## Optional NES ID identifiers (local prototype)

Open `profile-identifiers.html` locally in a browser. It is an isolated prototype with optional country, national ID, driver license, student, researcher, employee, company and additional global identifiers. It has no network connection, does not write storage, and only checks input shape/count. Test with fictional data only. `profile-identifiers.schema.json` is the proposed future input schema, not a deployed API. Country codes are ISO 3166-1 alpha-2; issuing country and issuer must be considered independently of profile country. Do not infer citizenship, affiliation, or company ownership from user-entered identifiers.

Production gate: keep identifiers private by default and optional; collect each only for an explicit necessary purpose and with appropriate authorization/retention rules. Derive NES ID from a separate account identifier, never a national ID. A dedicated authenticated profile API must enforce per-user ownership, CSRF protection, server-side country/type validation, rate limits, encryption at rest with independent key management, masked responses, deletion and audit events without raw identifier values. Do not store raw identifiers in Keycloak attributes, ID/access tokens, SCIM fields, public blockchain, or logs. Default to self-asserted; verification must be established separately by an authorized issuer or evidence, never accepted from client input. Do not enable this sensitive-data feature in production before security and privacy review.

Driver license identifier is optional. Capture the issuing country and authority separately; do not request a license photo or infer driving entitlement from a user-entered number. It is private and self-asserted until independently verified. Use fictional numbers only in this prototype.
