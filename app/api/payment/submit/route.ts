import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/lib/models/User";
import { Payment } from "@/lib/models/Payment";
import { getAuthUser } from "@/lib/apiAuth";
import { PAYMENT_CONFIG } from "@/lib/paymentConfig";

export async function POST(request: Request) {
  const user = await getAuthUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { screenshot } = await request.json();

    if (!screenshot || typeof screenshot !== "string" || !screenshot.startsWith("data:image")) {
      return NextResponse.json(
        { error: "Please upload a valid payment screenshot" },
        { status: 400 }
      );
    }

    await connectDB();

    const dbUser = await User.findById(user.id);
    if (!dbUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    if (dbUser.isPaid) {
      return NextResponse.json({ success: true, alreadyPaid: true });
    }

    await Payment.create({
      userId: user.id,
      amount: PAYMENT_CONFIG.amount,
      currency: PAYMENT_CONFIG.currency,
      receiverName: PAYMENT_CONFIG.receiverName,
      screenshot,
      status: "verified",
      verifiedAt: new Date(),
    });

    dbUser.isPaid = true;
    dbUser.planActivatedAt = new Date();
    await dbUser.save();

    return NextResponse.json({
      success: true,
      message: "Payment verified! Your plan is now active.",
    });
  } catch (error) {
    console.error("Payment submit error:", error);
    return NextResponse.json({ error: "Failed to verify payment" }, { status: 500 });
  }
}
