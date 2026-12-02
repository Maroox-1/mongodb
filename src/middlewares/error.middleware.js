export const globalErrorHandler = (err, req, res, next) => {
    const status = err.cause?.status || 500;

    return res.status(status).json({
        status,
        message: err.message || "Internal Server Error",
        err: err.cause?.errors || [],
        stack: err.stack
    });
};