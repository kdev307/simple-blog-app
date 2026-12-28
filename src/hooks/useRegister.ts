import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { routes } from "../constants/routes";
import API from "../utils/api";
import { emailRegex, passwordRegex } from "../constants/regex";
import useAuth from "./useAuth";
import { getAuthErrorMessage } from "../utils/authErrors";
import {
    createUserWithEmailAndPassword,
    deleteUser,
    GoogleAuthProvider,
    onAuthStateChanged,
    signInWithPopup,
} from "firebase/auth";
import { auth } from "../firebase/firebase";

interface FormData {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    confirmPassword: string;
    // age: string;
    // gender: string;
    bio: string;
    username: string;
    twitter: string;
    facebook: string;
    instagram: string;
    isExternalAuth: boolean;
}

interface FormErrors {
    [key: string]: string;
}

function useRegister() {
    const [formData, setFormData] = useState<FormData>({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
        // age: "",
        // gender: "",
        bio: "",
        username: "",
        twitter: "",
        instagram: "",
        facebook: "",
        isExternalAuth: false,
    });
    const [formErrors, setFormErrors] = useState<FormErrors>({});
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const firstNameRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        firstNameRef.current?.focus();

        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                const isGoogleUser = user.providerData.some(
                    (provider) => provider.providerId === "google.com"
                );
                if (isGoogleUser) {
                    setError(
                        "You are logged in via Google. Please use Google login to access your account."
                    );
                    return;
                }
            }
        });
        return () => unsubscribe();
    }, []);

    const navigate = useNavigate();
    const { refreshUser } = useAuth();

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const validateForm = () => {
        const errors: FormErrors = {};

        if (!formData.firstName.trim()) {
            errors.firstName = "First name is required";
        }

        if (!formData.lastName.trim()) {
            errors.lastName = "Last name is required";
        }

        if (!formData.email.trim()) {
            errors.email = "Email is required";
        } else if (!emailRegex.test(formData.email)) {
            errors.email = "Email is invalid";
        }

        if (!formData.password) {
            errors.password = "Password is required";
        } else if (formData.password.length < 8) {
            errors.password = "Password must be at least 8 characters long.";
        } else if (!passwordRegex.test(formData.password)) {
            errors.password =
                "Password must contain at least one uppercase letter, one number, and one special character.";
        }

        if (formData.password !== formData.confirmPassword) {
            errors.confirmPassword = "Passwords do not match";
        }

        // if (!formData.age.trim()) {
        //     errors.age = "Age is required";
        // } else if (isNaN(Number(formData.age)) || Number(formData.age) <= 0) {
        //     errors.age = "Age must be a positive number";
        // }

        // if (!formData.gender.trim()) {
        //     errors.gender = "Gender is required";
        // }

        if (!formData.bio.trim()) {
            errors.bio = "Bio is required";
        }

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleGoogleSignUp = async () => {
        const provider = new GoogleAuthProvider();
        try {
            setLoading(true);
            const result = await signInWithPopup(auth, provider);
            const user = result.user;
            if (!user.email) {
                throw new Error("Your Google account has no email address.");
            }

            const userExists = await checkIfUserExists(user.email);
            if (userExists) {
                setError(
                    "This email is already registered. Please log in using Google."
                );
                setLoading(false);
                return; // Stop further processing if the user already exists
            }

            const registerData = {
                firstName: user.displayName?.split(" ")[0] || "",
                lastName: user.displayName?.split(" ")[1] || "",
                email: user.email,
                bio: "",
                username: user.email,
                profilePicture: user.photoURL || "https://i.pravatar.cc/1000/",
                socialLinks: {
                    twitter: "",
                    facebook: "",
                    instagram: "",
                },
                totalPosts: 0,
                followers: 0,
                following: 0,
                subscriptionPlan: "Basic",
                lastLogin: new Date().toISOString(),
                isExternalAuth: true,
            };

            await API.post(routes.users, registerData);
            await refreshUser();
            alert("Google authentication successful!");
            navigate(routes.home);
        } catch (error) {
            console.error("Error during Google sign-up:", error);
            alert(
                "There was an error during Google registration. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setLoading(true);
        setError(null);

        const userExists = await checkIfUserExists(formData.email);
        if (userExists) {
            setError(
                "This email is already registered. Please log in instead."
            );
            setLoading(false);
            return;
        }

        const registerData = {
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            username: formData.username,
            // age: parseInt(formData.age),
            // gender: formData.gender,
            bio: formData.bio,
            profilePicture: "https://i.pravatar.cc/1000/",
            socialLinks: {
                twitter: "https://twitter.com/" + formData.twitter,
                facebook: "https://www.facebook.com/" + formData.facebook,
                instagram: "https://www.instagram.com/" + formData.instagram,
            },
            totalPosts: 0,
            followers: 0,
            following: 0,
            subscriptionPlan: "Basic",
            lastLogin: new Date().toISOString(),
            isExternalAuth: formData.isExternalAuth,
        };

        try {
            const { user } = await createUserWithEmailAndPassword(
                auth,
                formData.email,
                formData.password
            );
            try {
                await API.post(routes.users, registerData);
            } catch (error) {
                // Without a profile the account is unusable, so undo it
                await deleteUser(user);
                throw new Error(
                    "Could not save your profile. Please try again.",
                    { cause: error }
                );
            }
            await refreshUser();
            alert("Registration successful!");
            resetForm();
            navigate(routes.home);
        } catch (error) {
            console.error("Error during registration:", error);
            setError(
                getAuthErrorMessage(
                    error,
                    "There was an error during registration. Please try again."
                )
            );
        } finally {
            setLoading(false);
        }
    };

    const checkIfUserExists = async (email: string) => {
        try {
            // Call your backend API to check if the user exists
            const response = await API.get(routes.users, { params: { email } });
            return response.data.length > 0; // If response contains data, user exists
        } catch (error) {
            console.error("Error checking if user exists:", error);
            return false; // Default to false if error occurs
        }
    };

    const resetForm = () => {
        setFormData({
            firstName: "",
            lastName: "",
            email: "",
            password: "",
            confirmPassword: "",
            // age: "",
            // gender: "",
            bio: "",
            username: "",
            twitter: "",
            instagram: "",
            facebook: "",
            isExternalAuth: false,
        });
        setFormErrors({});
    };
    return {
        formData,
        formErrors,
        handleChange,
        handleSubmit,
        handleGoogleSignUp,
        loading,
        error,
        firstNameRef,
    };
}

export default useRegister;
