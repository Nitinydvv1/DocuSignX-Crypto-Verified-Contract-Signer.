import crypto from 'crypto';

/**
 * Generates a secure SHA-256 hash from a file buffer.
 * This ensures the document is immutable before it is uploaded to S3.
 * 
 * @param buffer The file buffer (e.g., from multer)
 * @returns The hex representation of the SHA-256 hash
 */
export const generateFileHash = (buffer: Buffer): string => {
  const hash = crypto.createHash('sha256');
  hash.update(buffer);
  return hash.digest('hex');
};

/**
 * Binds a user's signature data with the original document's hash to create a cryptographically secure signature hash.
 * 
 * @param originalDocumentHash The SHA-256 hash of the original PDF
 * @param signerId The user ID of the signer
 * @param timestamp The exact ISO string timestamp of the signature
 * @param ipAddress The IP address of the signer
 * @returns A composite SHA-256 hash representing the binding of signature to document
 */
export const generateSignatureHash = (
  originalDocumentHash: string,
  signerId: string,
  timestamp: string,
  ipAddress: string
): string => {
  const signatureData = `${originalDocumentHash}|${signerId}|${timestamp}|${ipAddress}`;
  const hash = crypto.createHash('sha256');
  hash.update(signatureData);
  return hash.digest('hex');
};
