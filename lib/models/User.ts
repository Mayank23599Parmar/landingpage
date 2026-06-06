import mongoose, { Schema, models, model } from "mongoose";
import type { OnboardingData } from "@/lib/types";

export interface IUser {
  _id: mongoose.Types.ObjectId;
  email: string;
  passwordHash: string;
  name: string;
  whatsapp?: string;
  isPaid: boolean;
  planActivatedAt?: Date;
  onboardingComplete: boolean;
  onboardingStep: number;
  onboardingData: OnboardingData;
  currentPageId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true },
    name: { type: String, default: "" },
    whatsapp: { type: String },
    isPaid: { type: Boolean, default: false },
    planActivatedAt: { type: Date },
    onboardingComplete: { type: Boolean, default: false },
    onboardingStep: { type: Number, default: 1 },
    // Flexible JSON blob — avoids Mongoose cast errors on partial step saves
    onboardingData: { type: Schema.Types.Mixed, default: {} },
    currentPageId: { type: Schema.Types.ObjectId, ref: "Page" },
  },
  { timestamps: true }
);

if (models.User) {
  delete models.User;
}
export const User = model<IUser>("User", UserSchema);
