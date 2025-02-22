import { useState } from "react";
import SubmitButton from "../../atoms/buttons/SubmitButton";
import Headings from "../../atoms/headings/Headings";
import Labels from "../../atoms/label/Labels";
import Inputs from "../../atoms/input/Inputs";
import { Link } from "react-router-dom";

function Register() {
    const [firstName, setFirstName] = useState<string>("");
    const [lastName, setLastName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [confirmPassword, setConfirmPassword] = useState<string>("");
    // const [passwordError, setPasswordError] = useState<string>("");

    const handleSubmit = () => {};

    return (
        <>
            <div className="w-xl mx-auto mt-30 p-6 bg-[#fffff0] shadow-lg rounded-lg">
                <Headings
                    type="h2"
                    content="Register"
                    classname="font-bold text-5xl m-4 p-4 text-center text-[#333]"
                />

                <form
                // onSubmit={handleSubmit}
                // className="w-full flex flex-col items-center justify-center gap-4 py-6 px-12"
                >
                    <Labels text="First Name" htmlFor="firstName" />
                    <br />
                    <Inputs
                        type="text"
                        placeholder="John"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                    />
                    <br />
                    <br />

                    <Labels text="Last Name" htmlFor="lastName" />
                    <br />
                    <Inputs
                        type="text"
                        placeholder="Doe"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                    />
                    <br />
                    <br />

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
                        placeholder="Enter password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <br />
                    <br />

                    <Labels text="Confirm Password" htmlFor="confirmPassword" />
                    <br />
                    <Inputs
                        type="password"
                        placeholder="Re-enter password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                    <br />
                    <br />
                    <SubmitButton
                        value="Register"
                        type="submit"
                        onClick={handleSubmit}
                    />
                </form>
            </div>
            <div className="w-xl mx-auto p-6 my-12 bg-[#fffff0]  shadow-lg rounded-lg">
                <p className="text-2xl text-center">
                    Already have an account ?{" "}
                    <Link to="/login" className="font-semibold">
                        Log In
                    </Link>
                </p>
            </div>
        </>
    );
}

export default Register;
