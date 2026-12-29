export function notFoundHandler(req, res) {
    res.status(404).json({ error: "NotFound", message: "Resource not found." });
}

export function errorHandler(err, req, res, next) {
    console.error(err);

    if (err && err.message === "Not allowed by CORS") {
        return res.status(403).json({ error: "Forbidden", message: "Origin not allowed." });
    }

    const status = Number.isInteger(err?.status) ? err.status : 500;
    res.status(status).json({
        error: status === 500 ? "InternalServerError" : err.name || "Error",
        message: status === 500 ? "An unexpected error occurred." : err.message,
    });
}
