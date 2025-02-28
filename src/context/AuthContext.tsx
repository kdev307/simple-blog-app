import { createContext, useEffect, useState } from "react";
import { User } from "../types";

interface AuthContextType {
    isLoggedIn: boolean;
    user: User | null;
    login: (user: User) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function AuthProvider({ children }: { children: React.ReactNode }) {
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const userLoggedIn = sessionStorage.getItem("isLoggedIn");
        const storedUser = sessionStorage.getItem("user");
        if (userLoggedIn === "true" && storedUser) {
            setIsLoggedIn(true);
            setUser(JSON.parse(storedUser));
        }
    }, []);

    function login(user: User) {
        setIsLoggedIn(true);
        setUser(user);
        sessionStorage.setItem("isLoggedIn", "true");
        sessionStorage.setItem("user", JSON.stringify(user));
    }

    function logout() {
        setIsLoggedIn(false);
        setUser(null);
        sessionStorage.setItem("isLoggedIn", "false");
        sessionStorage.removeItem("user");
    }

    return (
        <AuthContext.Provider value={{ isLoggedIn, user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export { AuthProvider, AuthContext };
