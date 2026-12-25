export const THANK_YOU_COOKIE = "r3r_thank_you";

export type ThankYouSource = "contact" | "manufacturing";

export const THANK_YOU_COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax" as const,
  path: "/thank-you",
  maxAge: 120,
  secure: process.env.NODE_ENV === "production",
};
