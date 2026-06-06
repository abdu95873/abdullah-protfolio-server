const PRODUCTION_CLIENT_URL = "https://abdullah-protfolio-client.vercel.app";
const PRODUCTION_API_URL = "https://abdullah-protfolio-server.vercel.app";

export const getAllowedOrigins = () => {
  const fromEnv = (process.env.CLIENT_URL || "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);

  return [
    "http://localhost:5173",
    PRODUCTION_CLIENT_URL,
    ...fromEnv,
  ];
};

export const isAllowedOrigin = (origin) => {
  if (!origin) return true;

  const allowed = getAllowedOrigins();
  if (allowed.includes(origin)) return true;

  // Vercel preview deployments
  if (/^https:\/\/[\w-]+\.vercel\.app$/.test(origin)) return true;

  return false;
};

export { PRODUCTION_API_URL, PRODUCTION_CLIENT_URL };
