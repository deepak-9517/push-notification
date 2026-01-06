import { tryCatch } from "../middlewares/errorHandler.js";
    import ErrorHandler from "../utils/errorClass.js";
    export const sayHello = tryCatch((req, res,next) => {
    // if(true)
    // return next(new ErrorHandler("user not found",404)) //this is global error handlder
    res.status(200).json({ success: true, message: "Hello from API!" });
});