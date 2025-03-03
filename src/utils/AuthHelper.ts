export const getAuthStatus = (): boolean => {
    const storedUser = sessionStorage.getItem("user");
    return !!storedUser;
};
