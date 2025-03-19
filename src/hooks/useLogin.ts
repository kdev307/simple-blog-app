import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "./useAuth";
// import API from "../utils/api";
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

    useEffect(() => {
        emailRef.current?.focus();
    }, []);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prevState) => ({
            ...prevState,
            [name]: value,
        }));
    };

    // const validateUser = async (email: string, password: string) => {
    //     if (!email || !password) {
    //         return "Please fill in both fields.";
    //     }

    //     if (!emailRegex.test(email)) {
    //         return "Please enter a valid email address.";
    //     }

    //     try {
    //         setLoading(true);
    //         const response = await API.get(
    //             `/users?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
    //         );

    //         const user = response.data[0];
    //         if (!user) {
    //             return "Invalid credentials.";
    //         }

    //         return user;
    //     } catch (error) {
    //         console.error("Error while checking user:", error);
    //         return "Something went wrong. Please try again.";
    //     } finally {
    //         setLoading(false);
    //     }
    // };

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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        // without firebase authentication
        // const data = await validateUser(formData.email, formData.password);
        // if (typeof data === "string") {
        //     setError(data);
        // } else {
        //     login(data);
        //     navigate(routes.home);
        // }

        // with firebase authentication
        const { email, password } = formData;
        const userValidation = await validateUser(email, password);
        if (typeof userValidation === "string") setError(userValidation);
        else {
            try {
                await login(email, password);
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
        emailRef,
    };
};

export default useLogin;
