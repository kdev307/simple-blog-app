import { useState } from "react";
import SubmitButton from "../../atoms/buttons/SubmitButton";
import Headings from "../../atoms/headings/Headings";
import Inputs from "../../atoms/input/Inputs";
import Labels from "../../atoms/label/Labels";
import { Link } from "react-router-dom";

interface LoginProps {
    handleLogin: () => void;
}

function Login({ handleLogin }: LoginProps) {
    const dummyUserData = [
        {
            email: "john.doe@example.com",
            password: "Abcd1234!@#$",
        },
        {
            email: "jane.doe@example.com",
            password: "Test1234!@#$",
        },
        {
            email: "jatin.doe@example.com",
            password: "1234!@#$",
        },
    ];
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    // const [error, setError] = useState<string>("");

    const validateUser = (email: string, password: string) => {
        if (!email || !password) {
            return "Please fill in both fields.";
        }

        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(email)) {
            return "Please enter a valid email address.";
        }

        if (password.length < 8) {
            return "Password must be at least 8 characters long.";
        }

        const passwordRegex =
            /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
        if (!passwordRegex.test(password)) {
            return "Password must contain at least one uppercase letter, one number, and one special character.";
        }
        const user = dummyUserData.find((user) => user.email === email);
        if (!user) {
            return "Invalid User";
        } else if (user.password !== password) {
            return "Invalid Password";
        }

        return "";
    };

    const handleSubmit = () => {
        const error = validateUser(email, password);
        if (error) {
            alert(error);
        } else {
            alert(`Email: ${email} and ${password}`);
        }
        handleLogin();
        setEmail("");
        setPassword("");
    };

    return (
        <>
            <div className="w-xl mx-auto mt-30 p-6 bg-[#fffff0] shadow-lg rounded-lg">
                <Headings
                    type="h1"
                    content="Login"
                    classname="font-bold text-5xl m-4 p-4 text-center text-[#333]"
                />
                <form>
                    <Labels text="Email" htmlFor="email" />
                    <br />
                    <Inputs
                        type="email"
                        placeholder="john.doe@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <br />
                    <br />

                    <Labels text="Password" htmlFor="password" />
                    <br />
                    <Inputs
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <br />
                    <br />

                    <SubmitButton
                        value="Login"
                        type="submit"
                        onClick={handleSubmit}
                    />
                </form>
            </div>
            <div className="w-xl mx-auto p-6 my-12 bg-[#fffff0]  shadow-lg rounded-lg">
                <p className="text-2xl text-center">
                    Don't have an account ?{" "}
                    <Link to="/register" className="font-semibold">
                        Register
                    </Link>
                </p>
            </div>
        </>
    );
}

export default Login;
