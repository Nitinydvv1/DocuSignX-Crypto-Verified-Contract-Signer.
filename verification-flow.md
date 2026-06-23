# Cryptographic Verification Flow

This sequence diagram illustrates the lifecycle of a document within DocuSignX, from initial upload to final cryptographic verification.

```mermaid
sequenceDiagram
    autonumber
    actor Owner
    participant Frontend
    participant Backend
    participant DB as MongoDB
    participant AWS as AWS S3
    actor Signer
    actor Verifier

    %% Document Upload Phase
    Owner->>Frontend: Uploads PDF Contract
    Frontend->>Backend: POST /api/v1/documents (Multipart Form)
    Backend->>Backend: Generate originalFileHash (SHA-256 of Buffer)
    Backend->>AWS: Stream Buffer to S3 (Encrypted)
    AWS-->>Backend: Return S3 Object URL
    Backend->>DB: Save Document { originalFileHash, s3Url, ownerId }
    Backend-->>Frontend: Return Document Created Success

    %% Signature Phase
    Owner->>Frontend: Invite Signer
    Frontend->>Backend: POST /api/v1/signatures/requests
    Backend->>DB: Create SignatureRequest { documentId, signerEmail, status: PENDING }
    
    Signer->>Frontend: Reviews Document & Applies Signature
    Frontend->>Backend: POST /api/v1/signatures/:id/sign (Signer Context)
    Backend->>DB: Retrieve originalFileHash
    Backend->>Backend: Compute signatureHash(originalFileHash + SignerID + Timestamp + IP)
    Backend->>DB: Update SignatureRequest { signatureHash, status: SIGNED }
    Backend->>DB: Append to AuditLog
    Backend-->>Frontend: Return Signature Applied

    %% Verification Phase (Public or Private)
    Verifier->>Frontend: Uploads finalized PDF for verification
    Frontend->>Backend: POST /api/v1/verify
    Backend->>Backend: Compute SHA-256 of uploaded PDF
    Backend->>DB: Query Document by hash
    alt Hash Matches Database
        DB-->>Backend: Document Record Found
        Backend-->>Frontend: Verification SUCCESS (Authentic & Untampered)
    else Hash Does Not Match
        DB-->>Backend: Record Not Found
        Backend-->>Frontend: Verification FAILED (Document Tampered/Fake)
    end
```
