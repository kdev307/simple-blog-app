import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "./useAuth"; // Assuming this hook handles your login logic
import { routes } from "../constants/routes";
import { emailRegex } from "../constants/regex";
import { getAuthErrorMessage } from "../utils/authErrors";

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
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prevState) => ({
            ...prevState,
            [name]: value,
        }));
    };

    const validateForm = ({ email, password }: LoginState) => {
        if (!email || !password) {
            return "Please fill in both fields.";
        }

        if (!emailRegex.test(email)) {
            return "Please enter a valid email address.";
        }

        return null;
    };

    const handleGoogleLogin = async () => {
        try {
            setError(null);
            setLoading(true);
            await loginWithGoogle();
            navigate(routes.home); // Trigger navigation after successful Google login
        } catch (error) {
            console.error("Error during Google login:", error);
            setError(
                getAuthErrorMessage(
                    error,
                    "Failed to log in with Google. Please try again."
                )
            );
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const validationError = validateForm(formData);
        setError(validationError);
        if (validationError) return;

        try {
            setLoading(true);
            await login(formData.email, formData.password);
            navigate(routes.home);
        } catch (error) {
            console.error("Error during login:", error);
            setError(
                getAuthErrorMessage(
                    error,
                    "Failed to log in. Please try again."
                )
            );
        } finally {
            setLoading(false);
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
