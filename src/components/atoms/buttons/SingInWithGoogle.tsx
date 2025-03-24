// src/components/GoogleSignInButton.jsx
import React from "react";
import Buttons from "./Buttons";
// import { auth } from "../firebase"; // Import the Firebase auth module

const GoogleSignInButton = () => {
    // Handle Google Sign-In
    const handleGoogleSignIn = async () => {
        // const provider = new firebase.auth.GoogleAuthProvider();

        try {
            // const result = await auth.signInWithPopup(provider);
            // const user = result.user;
            // console.log("User signed in:", user);
            // You can now handle the user data or redirect as needed
        } catch (error) {
            console.error("Error signing in with Google:", error);
        }
    };

    return (
        <div className="flex justify-center items-center">
            <Buttons
                onClick={handleGoogleSignIn}
                className="flex items-center justify-center px-6 py-3 border-none bg-blue-600 text-white font-medium rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700"
                content="Continue with Google"
            />
        </div>
    );
};

export default GoogleSignInButton;
