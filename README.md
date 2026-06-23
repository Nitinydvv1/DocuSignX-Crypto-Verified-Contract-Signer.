# DocuSignX – Crypto Verified Contract Signer

DocuSignX is a next-generation, blockchain-inspired document signing platform. It allows organizations and individuals to securely upload contracts, orchestrate digital signatures, and cryptographically guarantee document authenticity using immutable SHA-256 hashing.

## 🚀 Key Features
*   **Cryptographic Verification:** Every document is hashed with SHA-256 upon upload. Signatures are mathematically bound to this original hash, making any post-signature tampering instantly detectable.
*   **Secure Cloud Storage:** Integrates with AWS S3 for secure, scalable object storage with signed, time-limited URLs for document access.
*   **Advanced Authentication:** Implements short-lived JWT Access Tokens combined with secure Refresh Token rotation and bcrypt password hashing (12 salt rounds).
*   **Premium Frontend:** Built on Vite, React, and TypeScript. Features a Stripe/Linear-inspired dark mode, glassmorphic UI, fluid micro-animations (Framer Motion), and real-time dashboard analytics (Recharts).

## 🛠️ Tech Stack
*   **Frontend:** React, TypeScript, Vite, Tailwind CSS (v3), Framer Motion, Recharts, Lucide Icons.
*   **Backend:** Node.js, Express.js, TypeScript, Mongoose (MongoDB).
*   **Cloud & Infrastructure:** AWS SDK v3 (S3 Multipart Uploads), AWS EC2 (Deployment target).
*   **Security:** `crypto` (SHA-256), `bcrypt`, `jsonwebtoken`, `helmet`, `zod` validation.

## ⚙️ Local Development Setup

### Prerequisites
*   Node.js (v18+)
*   MongoDB (Local instance or Atlas Cluster)
*   AWS Account (S3 Bucket credentials)

### Backend Setup
1. Navigate to the backend directory: `cd backend`
2. Install dependencies: `npm install`
3. Configure your `.env` file based on the provided skeleton.
4. Start the development server: `npm run dev` (Requires setting up ts-node/nodemon in package.json)

### Frontend Setup
1. Navigate to the frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Start the Vite development server: `npm run dev`
4. Access the web interface at `http://localhost:5173`.

## 🛡️ Security Architecture
DocuSignX treats security as a first-class citizen. Document buffers are read into memory via `multer`, securely hashed to derive the `originalFileHash`, and only then streamed to an encrypted AWS S3 bucket. Any subsequent signature event hashes the signer's identity, timestamp, and IP address against the `originalFileHash`, creating an unbreakable chain of custody.

---
*Built as a capstone architecture project demonstrating production-readiness, security, and elite UI/UX.*
