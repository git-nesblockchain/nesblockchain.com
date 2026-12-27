# NES Blockchain Global Identity + Genomics Architecture

Status: Architecture proposal / not deployed. This document defines the integration boundary for all requested identity and genomics systems. It does not authorize collection of real genetic samples or personal genomic records.

## 1. Scope

| Domain | Standard / data | Purpose | Initial integration boundary |
|---|---|---|---|
| Human identity | NES ID | Internal canonical account identifier | Internal identity registry |
| Research identity | ORCID | Researcher identity and works | ORCID OAuth; store iD and consented metadata |
| Cultural identity | ISNI | Person/organization authority identifier | External identifier link and provenance |
| Authority records | VIAF | Link library authority records | External record references; not authentication |
| Authentication | OIDC | Sign-in and delegated authorization | Authorization Code + PKCE; server-side token handling |
| Decentralized identity | W3C DID | User-controlled decentralized identifier | DID document and resolver integration |
| Credentials | W3C VC Data Model 2.0 | Signed attestations | Issuer, holder, verifier and status/revocation |
| Credential exchange | OpenID4VCI / OpenID4VP | Issue and present credentials | Separate issuance and presentation endpoints |
| Genetic data | DNA | Biological sequence source | Encrypted off-chain vault only |
| Genomic reference | Genome | Assembly, annotation and reference metadata | Versioned metadata and controlled file storage |
| Genetic variation | SNP | Single-nucleotide variant records | VCF-compatible representation; access-controlled |
| Genetic fingerprint markers | STR | Repeat-locus measurements | Structured, highly restricted records; no public lookup |

## 2. Identity architecture

- 'nes_id' is the internal primary key. External identifiers are linked records, never replacements for 'nes_id'.
- ORCID is an identity provider for researcher sign-in only when the user explicitly links and authorizes it.
- OIDC is the login protocol. Do not treat an ORCID iD, ISNI, VIAF record, DID string, wallet address, or Gravatar profile as proof of control without the relevant verification flow.
- DID methods must be explicitly allowlisted. Resolve and validate DID documents; do not trust arbitrary DID URLs.
- VC verification must validate issuer trust, proof, expiry, audience/domain binding where applicable, and credential status/revocation.
- OpenID4VCI issues credentials; OpenID4VP requests and receives presentations. Keep issuer and verifier roles separately authorized.
- Wallet login remains proof-of-control by a fresh, domain-bound, nonce-based signature. Support EVM, Solana and Bitcoin adapters without collecting seed phrases or private keys.
- Gravatar is profile/avatar metadata only, not an authentication factor.

## 3. Genomics architecture and privacy boundary

Genetic and genomic information is highly sensitive personal data. Keep raw DNA, FASTQ, FASTA, BAM/CRAM, VCF, SNP and STR payloads outside public and permissionless blockchains.

Recommended separation:

1. **Encrypted Genomics Vault** — encrypted object storage for source files and derived datasets.
2. **Genomics Metadata Service** — dataset IDs, format, genome assembly/version, pipeline version, provenance, checksums and retention metadata. Avoid names and direct identifiers in object paths.
3. **Consent & Policy Service** — purpose-specific consent, permitted operations, recipients, expiry, withdrawal and legal basis.
4. **Identity Link Service** — stores a separately protected mapping between 'nes_id' and a genomics subject pseudonym. Keep the mapping away from public identity/profile data.
5. **Audit Service** — records access decisions and actions without copying genetic payloads into logs.
6. **Blockchain Anchoring** — store only opaque dataset reference IDs, cryptographic commitments/hashes, consent receipts, policy version, issuer signatures and audit event commitments. Never store DNA sequences, SNP/STR values, names, ORCID tokens, private keys or decryptable object URLs on-chain.

A hash is not anonymization. Genetic data can be identifying even after names are removed. Do not publish hashes of predictable or low-entropy personal fields; use keyed commitments or random opaque identifiers and keep keys off-chain.

## 4. Suggested logical data model

- 'identity_subject(nes_id, status, created_at)'
- 'identity_identifier(id, nes_id, namespace, value_encrypted_or_tokenized, verification_status, provenance, linked_at)'
- 'identity_provider_link(id, nes_id, provider, subject_ref, scopes, linked_at, revoked_at)'
- 'did_binding(id, nes_id, did, method, verification_status, created_at, revoked_at)'
- 'credential_record(id, nes_id, issuer_did, credential_type, status_ref, issued_at, expires_at, storage_ref)'
- 'genomics_subject(subject_id, nes_id_ref, consent_ref, status)' — access restricted; use a pseudonymous subject ID.
- 'genomics_dataset(dataset_id, subject_id, format, assembly, pipeline_version, object_ref, checksum_commitment, classification, created_at, retention_until)'
- 'genomics_variant(dataset_id, variant_type, reference_build, restricted_payload_ref)' — values remain in the encrypted vault.
- 'consent_record(consent_id, subject_id, purpose, data_categories, recipient_policy, granted_at, expires_at, withdrawn_at)'
- 'access_audit(event_id, actor_ref, subject_ref, dataset_ref, action, purpose, decision, timestamp)'
- 'chain_anchor(anchor_id, object_type, opaque_ref, commitment, policy_version, tx_ref, anchored_at)'

These are logical entities, not a finalized SQL migration. Choose database types, indexes and retention rules only after threat modeling and jurisdictional review.

## 5. Security requirements

- Explicit, granular, informed consent for each genomic purpose; no bundled consent with ordinary account registration.
- Separate consent for research, clinical use, identity matching, sharing, and onward transfer.
- Default deny; least privilege; purpose limitation; short-lived scoped access grants.
- Encryption in transit and at rest; envelope encryption with KMS/HSM-managed keys; separate keys per tenant or data domain.
- No raw genetic data in browser local storage, analytics, telemetry, application logs, Git repositories, public IPFS, or public blockchain.
- No genetic matching/search endpoint exposed publicly.
- Require step-up authentication for export, sharing, deletion, key rotation and administrative access.
- Maintain access logs and alert on bulk reads, unusual exports and privilege escalation.
- Support consent withdrawal, retention expiry, deletion workflows and cryptographic erasure where legally and technically appropriate. Blockchain anchors must not contain personal data and cannot be assumed erasable.
- Conduct DPIA/privacy review, threat modeling, penetration testing and independent security review before production.
- Do not use genetic data for eligibility, employment, insurance, law-enforcement or other consequential decisions without a separately approved lawful basis, safeguards and governance process.

## 6. API boundaries

Suggested service boundaries (names are proposals, not deployed endpoints):

- '/identity/oidc/*' — OIDC authorization/callback/session
- '/identity/orcid/link' — ORCID account linking and consent
- '/identity/identifiers/*' — ISNI/VIAF/ORCID external identifier references
- '/identity/did/*' — DID registration, resolution and verification
- '/credentials/issue/*' — OpenID4VCI issuance
- '/credentials/present/*' — OpenID4VP presentation and verification
- '/genomics/consents/*' — consent grant, scope review and withdrawal
- '/genomics/datasets/*' — metadata and access-controlled dataset operations
- '/genomics/exports/*' — audited, step-up protected exports
- '/audit/access/*' — restricted audit queries

All endpoints require authentication, authorization, input validation, rate limiting and audit events. Genomics endpoints additionally require a valid purpose-specific consent decision.

## 7. Delivery phases

1. **Foundation** — threat model, data classification, consent model, identity registry and service boundaries.
2. **Identity** — stabilize ORCID OAuth/OIDC, NES ID linking, wallet proof-of-control, ISNI/VIAF reference links.
3. **DID and credentials** — DID methods allowlist, VC issuer/holder/verifier, OpenID4VCI and OpenID4VP conformance tests.
4. **Genomics metadata only** — schema, encrypted storage adapter, pseudonymous subject mapping, consent and audit. Use synthetic test fixtures only.
5. **Genomics workflows** — controlled import/validation of FASTA/FASTQ/VCF and STR-derived data, access/export controls and deletion tests.
6. **Blockchain anchoring** — anchor opaque commitments and consent/audit receipts only after privacy review.
7. **Production gate** — independent security/privacy review, recovery test, incident runbook and explicit owner approval.

## 8. Current repository observations

- 'login/index.html' currently renders ORCID Connect and the Global Identity widget.
- 'widgets/global-identity.js' currently displays ISNI, VIAF, OIDC, DID, VC and OpenID4VC reference cards. Its own notice says these are reference links/preparation, not live API integrations.
- 'widgets/orcid-connect.js' links to 'https://auth.nesblockchain.com/'; this repository inspection does not establish that the OAuth flow, session handling or production deployment has passed end-to-end tests.
- No DNA/Genome/SNP/STR data pipeline or encrypted genomics vault was verified during this review.

## 9. Acceptance criteria

- ORCID linking can be added and revoked without changing the stable 'nes_id'.
- OIDC login uses Authorization Code + PKCE, state and nonce validation, secure server-side sessions and tested logout.
- DID and VC tests reject invalid proofs, untrusted issuers, expired credentials and revoked credentials.
- OpenID4VCI and OpenID4VP pass interoperability tests with supported wallets.
- Synthetic genomic fixtures can be imported, validated, encrypted, authorized, audited, exported and deleted end-to-end.
- Automated tests prove raw genomic payloads and direct identifiers never enter public chain transactions, client telemetry or application logs.
- Consent withdrawal blocks future access and triggers the approved retention/deletion workflow.
- No production genomic dataset is accepted until the privacy and security gates are signed off.
