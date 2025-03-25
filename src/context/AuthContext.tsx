// without firebase authentication
// import { createContext, useEffect, useState } from "react";
// import { User } from "../types";

// interface AuthContextType {
//     user: User | null;
//     login: (user: User) => void;
//     logout: () => void;
// }

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// function AuthProvider({ children }: { children: React.ReactNode }) {
//     const [user, setUser] = useState<User | null>(null);

//     useEffect(() => {
//         const storedUser = sessionStorage.getItem("user");
//         if (storedUser) {
//             setUser(JSON.parse(storedUser));
//         }
//     }, []);

//     function login(user: User) {
//         setUser(user);
//         sessionStorage.setItem("user", JSON.stringify(user));
//     }

//     function logout() {
//         setUser(null);
//         sessionStorage.removeItem("user");
//     }

//     return (
//         <AuthContext.Provider value={{ user, login, logout }}>
//             {children}
//         </AuthContext.Provider>
//     );
// }

// export { AuthProvider, AuthContext };

// with firebase authentication
import { createContext, useEffect, useState } from "react";
import { User } from "../types";
import {
    GoogleAuthProvider,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signInWithPopup,
    signOut,
} from "firebase/auth";
import { auth } from "../firebase/firebase";
import API from "../utils/api";
import Loader from "../components/atoms/loader/Loader";

interface AuthContextProps {
    user: User | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    loginWithGoogle: () => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                try {
                    const response = await API.get(
                        `/users?email=${firebaseUser.email}`
                    );
                    const dbUser = response.data[0];

                    if (dbUser) {
                        setUser({
                            ...dbUser,
                            lastLogin:
                                firebaseUser.metadata.lastSignInTime ||
                                dbUser.lastLogin,
                        });
                    } else {
                        console.error("User not found in the database.");
                        setUser(null);
                    }
                } catch (error) {
                    console.error("Error fetching user data:", error);
                    setUser(null);
                }
            } else setUser(null);
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    async function login(email: string, password: string) {
        try {
            setLoading(true);
            await signInWithEmailAndPassword(auth, email, password);
        } catch (error) {
            console.error("Error during login:", error);
            throw error;
        } finally {
            setLoading(false);
        }
    }

    async function loginWithGoogle() {
        const provider = new GoogleAuthProvider();
        try {
            setLoading(true);
            const result = await signInWithPopup(auth, provider);
            const user = result.user;

            // No need to call `login` here with an empty password
            // Firebase already has the user authenticated
            setUser({
                ...user,
                lastLogin: user.metadata.lastSignInTime,
            });
        } catch (error) {
            console.error("Error during Google login:", error);
            throw new Error("Failed to log in with Google. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    async function logout() {
        try {
            setLoading(true);
            await signOut(auth);
            setUser(null);
        } catch (error) {
            console.error("Error during logout:", error);
        } finally {
            setLoading(false);
        }
    }
    if (loading) return <Loader />;

    return (
        <AuthContext.Provider
            value={{ user, loading, login, loginWithGoogle, logout }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export { AuthContext, AuthProvider };
