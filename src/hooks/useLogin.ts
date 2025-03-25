import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "./useAuth"; // Assuming this hook handles your login logic
import { routes } from "../constants/routes";
import { emailRegex } from "../constants/regex";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase";

interface LoginState {
    email: string;
    password: string;
}

const useLogin = () => {
    const [formData, setFormData] = useState<LoginState>({
        email: "",
        password: "",
    });
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const emailRef = useRef<HTMLInputElement>(null);

    const { login, loginWithGoogle } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        emailRef.current?.focus();

        const unsubscribe = auth.onAuthStateChanged((user) => {
            if (user) {
                // Automatically navigate to home when the user is logged in
                navigate(routes.home);
            }
        });

        return () => unsubscribe(); // Clean up the subscription on unmount
    }, [navigate]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prevState) => ({
            ...prevState,
            [name]: value,
        }));
    };

    const validateUser = async (email: string, password: string) => {
        if (!email || !password) {
            return "Please fill in both fields.";
        }

        if (!emailRegex.test(email)) {
            return "Please enter a valid email address.";
        }

        try {
            setLoading(true);
            const userCredential = await signInWithEmailAndPassword(
                auth,
                email,
                password
            );
            return userCredential.user;
        } catch (error: any) {
            console.error("Error during login:", error);
            if (
                error.code === "auth/user-not-found" ||
                error.code === "auth/wrong-password"
            ) {
                return "Invalid credentials.";
            } else {
                return "Something went wrong. Please try again.";
            }
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        try {
            setLoading(true);
            await loginWithGoogle();
            navigate(routes.home); // Trigger navigation after successful Google login
        } catch (error) {
            console.error("Error during Google login:", error);
            setError("Failed to log in with Google. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        const { email, password } = formData;
        const userValidation = await validateUser(email, password);
        if (typeof userValidation === "string") {
            setError(userValidation);
        } else {
            try {
                await login(email, password);
                // Ensure the redirection happens only after login is successful
                navigate(routes.home);
            } catch (error) {
                console.error("Error during login:", error);
                setError("Failed to log in. Please try again.");
            }
        }
    };

    return {
        formData,
        loading,
        error,
        handleChange,
        handleSubmit,
        handleGoogleLogin,
        emailRef,
    };
};

export default useLogin;
