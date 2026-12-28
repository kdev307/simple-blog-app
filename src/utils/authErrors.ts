const messages: Record<string, string> = {
    "auth/email-already-in-use":
        "This email is already registered. Please log in instead.",
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/weak-password": "Please choose a stronger password.",
    "auth/invalid-credential": "Invalid credentials.",
    "auth/user-not-found": "Invalid credentials.",
    "auth/wrong-password": "Invalid credentials.",
    "auth/too-many-requests": "Too many attempts. Please try again later.",
    "auth/network-request-failed":
        "Network error. Please check your connection and try again.",
    "auth/operation-not-allowed": "This sign-in method is not enabled.",
    "auth/popup-closed-by-user": "Google sign-in was cancelled.",
};

const getErrorCode = (error: unknown): string =>
    typeof error === "object" && error !== null && "code" in error
        ? String(error.code)
        : "";

export const getAuthErrorMessage = (
    error: unknown,
    fallback: string
): string => {
    const code = getErrorCode(error);
    if (code) return messages[code] ?? fallback;
    return error instanceof Error && error.message ? error.message : fallback;
};
