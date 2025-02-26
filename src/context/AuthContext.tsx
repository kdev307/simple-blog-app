import { createContext, useEffect, useState } from "react";

interface AuthContextType {
    isLoggedIn: boolean;
    login: () => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function AuthProvider({ children }: { children: React.ReactNode }) {
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

    useEffect(() => {
        const userLoggedIn = sessionStorage.getItem("isLoggedIn");
        if (userLoggedIn === "true") setIsLoggedIn(true);
    }, []);

    function login() {
        setIsLoggedIn(true);
        sessionStorage.setItem("isLoggedIn", "true");
    }

    function logout() {
        setIsLoggedIn(false);
        sessionStorage.setItem("isLoggedIn", "false");
    }
    return (
        <AuthContext.Provider value={{ isLoggedIn, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export { AuthProvider, AuthContext };
