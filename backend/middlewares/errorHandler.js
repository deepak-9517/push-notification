export const globalErrorHandler = (err, req, res, next) => {
        err.message = err.message || "Internal server error";
        err.statusCode = err.statusCode || 500;

        if (err.name === "CastError") {
            err.message = "Invalid ID";
        }

        return res.status(err.statusCode).json({
            status: 500,
            message: err.message
        });
        };

       export const tryCatch = (func) => (req, res, next) => {
        return Promise.resolve(func(req, res, next)).catch(next);
        };