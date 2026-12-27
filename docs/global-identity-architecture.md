# NES Global Identity Architecture

## Objective

Provide one NES ID account that can link international name registries, federated login providers, decentralized identifiers and verifiable credentials. External identifiers remain separate claims and are never silently merged.

## Components

| Component | Role in NES | Integration boundary |
|---|---|---|
| ISNI | International identifier for public identities in cultural and creative fields | Registry lookup and user-verified linking |
| VIAF | Cross-library authority record linking | Search/reference lookup; not an authentication provider |
| OpenID Connect (OIDC) | Federated authentication | Validate issuer, audience, signature, nonce, state and redirect URI |
| W3C DID | Decentralized identifier | DID method-specific resolution and verification |
| Verifiable Credentials (VC) | Signed claims issued by trusted issuers | Verify issuer, proof, validity, status and schema |
| OpenID4VCI | Credential issuance flow | User-authorized credential offer and issuance |
| OpenID4VP | Credential presentation flow | Request and verify user-approved presentation |

## Identity model

- NES ID is the internal primary identifier.
- ORCID/OIDC subject, ISNI, VIAF and DID are distinct linked identifiers.
- A link is added only after proof of control or a trustworthy registry match and explicit user consent.
- ISNI and VIAF are discovery/authority identifiers; neither proves legal identity by itself.
- A DID is not inherently proof of a real-world identity.
- A VC proves that an issuer made a claim; trust depends on issuer governance and verification.
- Wallet addresses are separate cryptographic account identifiers and must not become NES ID.

## Suggested record shape

```json
{
  "nes_id": "NES-USER-ID",
  "linked_identifiers": [
    {"type": "orcid", "issuer": "https://orcid.org", "subject": "verified-subject"},
    {"type": "isni", "value": "user-consented-isni", "status": "unverified"},
    {"type": "viaf", "value": "user-consented-viaf", "status": "unverified"},
    {"type": "oidc", "issuer": "https://issuer.example", "subject": "pairwise-subject"},
    {"type": "did", "value": "did:example:placeholder", "status": "unverified"}
  ],
  "credentials": [],
  "status": "test"
}
```

The sample values are placeholders, not real identities. Store only necessary claims and metadata; do not copy credential contents or personal data into public logs.

## Security and privacy

1. Use Authorization Code Flow with PKCE for browser-based OIDC clients.
2. Validate OAuth state and OIDC nonce, exact issuer, audience, signature and redirect URI.
3. Use pairwise subject identifiers where supported; do not assume `sub` is globally unique across issuers.
4. Require explicit consent before linking identifiers or presenting credentials.
5. Support selective disclosure and data minimization where the credential format allows it.
6. Check credential expiry, revocation/status and issuer trust policy.
7. Never infer that a DID or wallet address is a person's civil identity without a separate trusted credential.
8. Separate authentication sessions from credential presentation and blockchain transaction signing.

## Implementation phases

- Phase 1: Global Identity widget and architecture documentation (UI/reference only).
- Phase 2: ORCID/OIDC integration and verified NES ID linking.
- Phase 3: ISNI/VIAF registry lookup adapters; user-confirmed association.
- Phase 4: DID method selection, resolver and DID document verification.
- Phase 5: VC issuer, holder wallet and verifier with trust registry/status checks.
- Phase 6: OpenID4VCI issuance and OpenID4VP presentation flows.
- Phase 7: security review, privacy review and interoperability tests.

## Current implementation status

The website contains a Global Identity UI that lists these standards and links to their authoritative documentation. This is not yet a working ISNI/VIAF API integration, general-purpose OIDC broker, DID resolver, VC issuer/verifier or OpenID4VC implementation. Keep all features in test mode until each integration has been implemented and tested.
