import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  email: string;
  phone?: string;
  password: string;
  categories: string[];
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>({
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  password: { type: String, required: true },
  categories: { type: [String], default: ['工作', '运动', '学习', '生活'] },
}, { timestamps: true });

export const User = mongoose.model<IUser>('User', UserSchema);
