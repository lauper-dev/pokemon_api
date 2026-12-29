import dotenv from "dotenv";

dotenv.config();

function parseOrigins(value) {
    return (value || "")
        .split(",")
        .map((origin) => origin.trim())
        .filter(Boolean);
}

function parseTrustProxy(value) {
    if (value === undefined || value === "") return "loopback";
    if (value === "true") return true;
    if (value === "false") return false;
    if (/^\d+$/.test(value)) return parseInt(value, 10);
    return value;
}

export const env = {
    nodeEnv: process.env.NODE_ENV || "development",
    port: parseInt(process.env.PORT, 10) || 3000,
    mongoUri: process.env.MONGO_URI || "mongodb://127.0.0.1:27017/PokemonDB",
    corsOrigins: parseOrigins(process.env.CORS_ORIGINS),
    trustProxy: parseTrustProxy(process.env.TRUST_PROXY),
    rateLimit: {
        windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS, 10) || 15 * 60 * 1000,
        max: parseInt(process.env.RATE_LIMIT_MAX, 10) || 300,
    },
};

if (env.nodeEnv === "production" && env.corsOrigins.length === 0) {
    console.warn(
        "[config] CORS_ORIGINS is empty in production: no browser origin will be allowed to call this API."
    );
}
