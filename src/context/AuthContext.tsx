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
import { createContext, useCallback, useEffect, useRef, useState } from "react";
import { User } from "../types";
import {
    User as FirebaseUser,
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
    refreshUser: () => Promise<User | null>;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    const latestRequest = useRef(0);

    // Loads the profile that belongs to a Firebase user. Only the most recent
    // request updates the state, so a slow, older lookup cannot overwrite it.
    const loadProfile = useCallback(
        async (firebaseUser: FirebaseUser | null): Promise<User | null> => {
            const request = ++latestRequest.current;
            let profile: User | null = null;
            try {
                if (firebaseUser?.email) {
                    const response = await API.get<User[]>("/users", {
                        params: { email: firebaseUser.email },
                    });
                    const dbUser = response.data[0];
                    if (dbUser) {
                        profile = {
                            ...dbUser,
                            lastLogin:
                                firebaseUser.metadata.lastSignInTime ||
                                dbUser.lastLogin,
                        };
                    }
                }
                return profile;
            } finally {
                if (request === latestRequest.current) setUser(profile);
            }
        },
        []
    );

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            try {
                await loadProfile(firebaseUser);
            } catch (error) {
                console.error("Error fetching user data:", error);
            }
            setLoading(false);
        });
        return () => unsubscribe();
    }, [loadProfile]);

    const refreshUser = () => loadProfile(auth.currentUser);

    async function requireProfile(firebaseUser: FirebaseUser) {
        const profile = await loadProfile(firebaseUser);
        if (!profile) {
            await signOut(auth);
            throw new Error("No account found. Please register first.");
        }
    }

    async function login(email: string, password: string) {
        const { user } = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );
        await requireProfile(user);
    }

    async function loginWithGoogle() {
        const { user } = await signInWithPopup(auth, new GoogleAuthProvider());
        await requireProfile(user);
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
            value={{
                user,
                loading,
                login,
                loginWithGoogle,
                logout,
                refreshUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export { AuthContext, AuthProvider };
