import axios from "axios";

export const API_ERROR_EVENT = "algosaathi:api-error";

export const reportApiFailure = (error: unknown) => {
    if (axios.isCancel(error)) return;

    const response = axios.isAxiosError(error) ? error.response : undefined;
    const responseMessage = response?.data?.message;
    let message: string;

    if (typeof responseMessage === "string" && responseMessage.trim()) {
        message = responseMessage;
    } else if (response?.status === 403) {
        message = "You do not have permission to perform this action.";
    } else if (response?.status === 404) {
        message = "The requested item could not be found.";
    } else if (response && response.status >= 500) {
        message = "A server error occurred. Please try again.";
    } else if (axios.isAxiosError(error) && error.code === "ECONNABORTED") {
        message = "The request timed out. Please try again.";
    } else if (!response) {
        message = "Unable to connect to the server. Check your connection and try again.";
    } else {
        message = "The request could not be completed. Please try again.";
    }

    window.dispatchEvent(new CustomEvent(API_ERROR_EVENT, { detail: message }));
};
