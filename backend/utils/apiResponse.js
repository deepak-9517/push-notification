export const success = (data, message = "Success") => ({ success: true, message, data });
    export const error = (message = "Error") => ({ success: false, message });