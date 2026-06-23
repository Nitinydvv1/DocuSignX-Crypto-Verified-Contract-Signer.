import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  email: string;
  passwordHash: string;
  firstName: string;
  lastName: string;
  role: 'OWNER' | 'SIGNER' | 'ADMIN';
  refreshToken?: string;
}

const userSchema = new Schema<IUser>({
  email: {
    type: String,
    required: true,
    unique: true,
    index: true,
    lowercase: true,
    trim: true,
  },
  passwordHash: {
    type: String,
    required: true,
  },
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ['OWNER', 'SIGNER', 'ADMIN'],
    default: 'SIGNER',
  },
  refreshToken: {
    type: String,
  },
}, { timestamps: true });

export const User = mongoose.model<IUser>('User', userSchema);
