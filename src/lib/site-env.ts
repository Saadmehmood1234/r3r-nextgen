const envOr = (val: string | undefined, fallback: string) => {
  const trimmed = val?.trim();
  return trimmed ? trimmed : fallback;
};

export const siteEnv = {
  companyName: envOr(
    process.env.NEXT_PUBLIC_COMPANY_NAME,
    "R3R NextGen (OPC) Pvt. Ltd.",
  ),
  contactEmail: envOr(
    process.env.NEXT_PUBLIC_CONTACT_EMAIL,
    "info@r3rnextgen.com",
  ),
  contactPhone: envOr(
    process.env.NEXT_PUBLIC_CONTACT_PHONE,
    "+91 97129 80864",
  ),
  address: envOr(
    process.env.NEXT_PUBLIC_ADDRESS,
    "Jhajjar, Haryana – 124105, India",
  ),
};
