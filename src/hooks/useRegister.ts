import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { routes } from "../constants/routes";
import API from "../utils/api";

function useRegister() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
        age: "",
        gender: "",
        bio: "",
    });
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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        const registerData = {
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            password: formData.password,
            username: formData.email,
            age: parseInt(formData.age),
            gender: formData.gender,
            bio: formData.bio,
            profilePicture: "https://i.pravatar.cc/1000/",
            socialLinks: {
                twitter: `https://twitter.com/${formData.firstName}_${formData.lastName}_${formData.age}`,
                facebook: `https://facebook.com/${formData.firstName}_${formData.lastName}_${formData.age}`,
                instagram: `https://instagram.com/${formData.firstName}_${formData.lastName}_${formData.age}`,
            },
            totalPosts: 0,
            followers: 0,
            following: 0,
            subscriptionPlan: "Basic",
            lastLogin: new Date().toISOString(),
        };

        try {
            await API.post("/users", registerData);
            alert("Registration successful!");
            resetForm();
            navigate(routes.login);
        } catch (error) {
            console.error("Error during registration:", error);
            alert("There was an error during registration. Please try again.");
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
        });
    };
    return { formData, handleChange, handleSubmit };
}

export default useRegister;
