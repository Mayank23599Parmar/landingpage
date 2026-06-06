import mongoose, { Schema, models, model } from "mongoose";

export interface IPayment {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  amount: number;
  currency: string;
  receiverName: string;
  screenshot: string;
  status: "verified";
  verifiedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const PaymentSchema = new Schema<IPayment>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    amount: { type: Number, required: true },
    currency: { type: String, default: "INR" },
    receiverName: { type: String, required: true },
    screenshot: { type: String, required: true },
    status: {
      type: String,
      enum: ["verified"],
      default: "verified",
    },
    verifiedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export const Payment = models.Payment || model<IPayment>("Payment", PaymentSchema);
