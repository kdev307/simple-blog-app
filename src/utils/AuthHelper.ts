export const getAuthStatus = (): boolean => {
    return sessionStorage.getItem("isLoggedIn") === "true";
};

export const setAuthStatus = (status: boolean): void => {
    sessionStorage.setItem("isLoggedIn", String(status));
};
