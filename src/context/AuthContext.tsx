import { createContext, useEffect, useState } from "react";

interface User {
    id: number;
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    username: string;
    age: number;
    gender: string;
    bio: string;
    profilePicture: string;
    socialLinks: {
        twitter: string;
        facebook: string;
        instagram: string;
    };
    totalPosts: number;
    followers: number;
    following: number;
    subscriptionPlan: string;
    lastLogin: string;
}

interface AuthContextType {
    isLoggedIn: boolean;
    user: User | null;
    login: (user: User) => void;

    // login: () => void;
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
