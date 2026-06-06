export const PAYMENT_CONFIG = {
  receiverName: process.env.NEXT_PUBLIC_PAYMENT_RECEIVER_NAME || "Dipal Sonone",
  amount: Number(process.env.NEXT_PUBLIC_PAYMENT_AMOUNT || "1000"),
  currency: "INR",
  upiId: process.env.NEXT_PUBLIC_PAYMENT_UPI_ID || "dipalsonone@upi",
  note: "PageCraft Lifetime Plan",
};

export function buildUpiPaymentUrl(): string {
  const { upiId, receiverName, amount, note } = PAYMENT_CONFIG;
  const params = new URLSearchParams({
    pa: upiId,
    pn: receiverName,
    am: amount.toFixed(2),
    cu: "INR",
    tn: note,
  });
  return `upi://pay?${params.toString()}`;
}
