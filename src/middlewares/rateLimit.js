import rateLimit from "express-rate-limit";
import { env } from "../config/env.js";

const jsonRateLimitHandler = (req, res) => {
    res.status(429).json({
        error: "TooManyRequests",
        message: "Too many requests, please try again later.",
    });
};

export const apiLimiter = rateLimit({
    windowMs: env.rateLimit.windowMs,
    limit: env.rateLimit.max,
    standardHeaders: true,
    legacyHeaders: false,
    handler: jsonRateLimitHandler,
});
