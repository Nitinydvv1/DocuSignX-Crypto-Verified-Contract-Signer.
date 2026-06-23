# Viva Defense & Architectural Panel QA Prep

This document contains complex, high-level questions that an architectural review board or academic panel might ask during a project defense, complete with rigorous, professional answers.

---

### Q1: Why did you choose SHA-256 for document hashing over other algorithms like MD5 or SHA-3?
**Answer:** 
MD5 and SHA-1 are cryptographically broken and highly susceptible to collision attacks, making them entirely unsuitable for legal or financial contracts. I selected SHA-256 (part of the SHA-2 family) because it currently provides the industry standard for cryptographic security, striking the optimal balance between computational efficiency and collision resistance. While SHA-3 is theoretically more secure against length extension attacks, SHA-256 is natively supported by Node.js `crypto`, AWS, and most standard libraries, making it highly performant for streaming large buffers without unnecessary overhead. Furthermore, since we are hashing the document to establish a deterministic fingerprint, SHA-256 guarantees that even a single bit change in the PDF will cascade into a completely different hash, instantly invalidating tampered documents.

### Q2: Explain your AWS IAM policy strategy. How do you prevent unauthorized public access to the S3 bucket containing sensitive contracts?
**Answer:**
Security at the storage layer is strictly enforced following the Principle of Least Privilege. 
1. **Block Public Access:** The S3 bucket has "Block Public Access" turned entirely on at the account and bucket level. There are no public bucket policies.
2. **IAM User/Role:** The Node.js backend communicates with S3 using a dedicated IAM Service Account with a tightly scoped policy that only grants `s3:PutObject` and `s3:GetObject` on that specific bucket ARN (`arn:aws:s3:::docusignx-bucket/*`).
3. **Signed URLs:** For a user to view a document, the backend verifies their JWT, ensures they have the correct RBAC (Role-Based Access Control) permissions in MongoDB, and then generates an AWS Presigned URL using `@aws-sdk/s3-request-presigner`. This URL is highly ephemeral (e.g., expires in 15 minutes), ensuring that even if the link is leaked, it becomes useless almost immediately.

### Q3: How does your JWT implementation defend against Cross-Site Scripting (XSS) and Cross-Site Request Forgery (CSRF) attacks?
**Answer:**
Our authentication architecture separates tokens by lifecycle and storage mechanism:
*   **Refresh Tokens (Long-lived):** These are strictly issued as `HttpOnly`, `Secure`, `SameSite=Strict` cookies. Because they are `HttpOnly`, malicious JavaScript injected via XSS cannot read them.
*   **Access Tokens (Short-lived):** The JWT Access token is kept in memory (e.g., React state or a closure variable) and attached to the `Authorization` header. It is intentionally *not* stored in `localStorage`, which is vulnerable to XSS. 
*   **CSRF Protection:** Because the Access Token requires explicit attachment to the Authorization header via frontend API logic, CSRF attacks (which rely on the browser automatically sending cookies) fail. While the Refresh Token is sent via cookie automatically, the `/refresh` endpoint solely issues new tokens and performs no state-changing operations on business data, neutralizing the CSRF threat. Furthermore, implementing Refresh Token Rotation ensures that if a refresh token is somehow intercepted, its reuse will invalidate the entire token family.

### Q4: If a malicious user gains access to the MongoDB database, can they forge a signed document?
**Answer:**
No, they cannot create a valid, verifying forged document if the system relies on the cryptographic chain. 
If an attacker alters the `originalFileHash` in the database to match a malicious PDF, the verification logic (`/api/v1/verify`) would indeed match the database hash. However, the true security lies in the **Audit Log and Signature Hashes**. 
The `signatureHash` is a composite of the `originalFileHash`, the signer's ID, and an exact timestamp. If the original document hash is altered in the DB, the previously computed signature hashes will no longer mathematically align. An integrity check algorithm running over the database would immediately flag the discrepancy. Furthermore, in a fully hardened enterprise deployment, we would periodically anchor a Merkle root of all document hashes to a public blockchain (like Ethereum), completely neutralizing the threat of a compromised centralized database.

### Q5: How do you handle large PDF files (e.g., 50MB+ scanned contracts) without crashing the Node.js event loop?
**Answer:**
Handling large files via standard memory buffers (`req.body`) would quickly cause V8 heap memory exhaustion and block the event loop, degrading the experience for all users.
To mitigate this, I implemented **AWS S3 Multipart Uploads** via the AWS SDK v3. Instead of buffering the entire file into Node's memory, we utilize Node.js `Streams`. The incoming file stream from the client (parsed via a streaming engine like `busboy`) is piped directly to S3 in chunks (typically 5MB parts). S3 reassembles the parts upon completion. For generating the SHA-256 hash dynamically, we pass the stream through a `crypto.createHash('sha256')` transform stream *while* it is uploading to S3, allowing us to compute the hash on-the-fly with a minimal memory footprint.
