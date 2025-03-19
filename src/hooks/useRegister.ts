import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { routes } from "../constants/routes";
import API from "../utils/api";
import { emailRegex, passwordRegex } from "../constants/regex";

interface FormData {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    confirmPassword: string;
    age: string;
    gender: string;
    bio: string;
    username: string;
    twitter: string;
    facebook: string;
    instagram: string;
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
        age: "",
        gender: "",
        bio: "",
        username: "",
        twitter: "",
        instagram: "",
        facebook: "",
    });
    const [formErrors, setFormErrors] = useState<FormErrors>({});
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const firstNameRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        firstNameRef.current?.focus();
    }, []);

    const navigate = useNavigate();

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
            return "Password must be at least 8 characters long.";
        }
        if (!passwordRegex.test(formData.password)) {
            return "Password must contain at least one uppercase letter, one number, and one special character.";
        }

        if (formData.password !== formData.confirmPassword) {
            errors.confirmPassword = "Passwords do not match";
        }

        if (!formData.age.trim()) {
            errors.age = "Age is required";
        } else if (isNaN(Number(formData.age)) || Number(formData.age) <= 0) {
            errors.age = "Age must be a positive number";
        }

        if (!formData.gender.trim()) {
            errors.gender = "Gender is required";
        }

        if (!formData.bio.trim()) {
            errors.bio = "Bio is required";
        }

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setLoading(true);
        setError(null);

        const registerData = {
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            password: formData.password,
            username: formData.username,
            age: parseInt(formData.age),
            gender: formData.gender,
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
        };

        try {
            await API.post(routes.users, registerData);
            alert("Registration successful!");
            resetForm();
            navigate(routes.login);
        } catch (error) {
            console.error("Error during registration:", error);
            alert("There was an error during registration. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setFormData({
            firstName: "",
            lastName: "",
            email: "",
            password: "",
            confirmPassword: "",
            age: "",
            gender: "",
            bio: "",
            username: "",
            twitter: "",
            instagram: "",
            facebook: "",
        });
        setFormErrors({});
    };
    return {
        formData,
        formErrors,
        handleChange,
        handleSubmit,
        loading,
        error,
        firstNameRef,
    };
}

export default useRegister;
