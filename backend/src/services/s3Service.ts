import { S3Client, PutObjectCommand, GetObjectCommand, CreateMultipartUploadCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import dotenv from 'dotenv';

dotenv.config();

const s3Client = new S3Client({
  region: process.env.AWS_REGION || 'us-east-1',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
  },
});

const BUCKET_NAME = process.env.AWS_S3_BUCKET_NAME || 'docusignx-bucket';

/**
 * Generates a presigned URL for securely downloading or viewing a document.
 */
export const generateSignedReadUrl = async (objectKey: string, expiresInSecs = 3600): Promise<string> => {
  const command = new GetObjectCommand({
    Bucket: BUCKET_NAME,
    Key: objectKey,
  });
  return await getSignedUrl(s3Client, command, { expiresIn: expiresInSecs });
};

/**
 * Uploads a file buffer directly to S3.
 * Suitable for smaller files (e.g., finalised signed documents).
 */
export const uploadBufferToS3 = async (buffer: Buffer, objectKey: string, contentType: string): Promise<string> => {
  const command = new PutObjectCommand({
    Bucket: BUCKET_NAME,
    Key: objectKey,
    Body: buffer,
    ContentType: contentType,
  });

  await s3Client.send(command);
  return `https://${BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${objectKey}`;
};

/**
 * Initiates a multipart upload for large documents.
 */
export const initiateMultipartUpload = async (objectKey: string, contentType: string): Promise<string | undefined> => {
  const command = new CreateMultipartUploadCommand({
    Bucket: BUCKET_NAME,
    Key: objectKey,
    ContentType: contentType,
  });
  const response = await s3Client.send(command);
  return response.UploadId;
};
