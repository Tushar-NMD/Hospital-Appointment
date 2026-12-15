export function isRazorpayConfigured(): boolean {
  const keyId = process.env.RAZORPAY_KEY_ID?.trim();
  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();

  if (!keyId || !keySecret) return false;
  if (keyId.startsWith("your_") || keyId.includes("your_key_id")) return false;
  if (keySecret.startsWith("your_") || keySecret.includes("your_key_secret")) return false;

  return true;
}
