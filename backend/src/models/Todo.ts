import mongoose, { Document, Schema } from 'mongoose';

export interface ITodo extends Document {
  userId: mongoose.Types.ObjectId;
  content: string;
  date: Date;
  category: string;
  completed: boolean;
  completedAt?: Date;
  isAllDay: boolean;
  photo?: string;
  reminder: {
    enabled: boolean;
    advanceMinutes: number;
  };
  lastCarriedOver?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const TodoSchema = new Schema<ITodo>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  content: { type: String, required: true },
  date: { type: Date, required: true },
  category: { type: String, required: true },
  completed: { type: Boolean, default: false },
  completedAt: { type: Date },
  isAllDay: { type: Boolean, default: true },
  photo: { type: String },
  reminder: {
    enabled: { type: Boolean, default: false },
    advanceMinutes: { type: Number, default: 15 }
  },
  lastCarriedOver: { type: Date },
}, { timestamps: true });

TodoSchema.index({ userId: 1, date: 1 });

export const Todo = mongoose.model<ITodo>('Todo', TodoSchema);
