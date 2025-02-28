import { useState } from "react";
// import SubmitButton from "../../atoms/buttons/SubmitButton";
import Headings from "../../atoms/headings/Headings";
import Labels from "../../atoms/label/Labels";
import Inputs from "../../atoms/input/Inputs";
import { Link } from "react-router-dom";
import Dropdown from "../../atoms/dropdown/Dropdown";
import TextArea from "../../atoms/textarea/TextArea";
import Buttons from "../../atoms/buttons/Buttons";
import API from "../../utils/api";

function Register() {
    const [firstName, setFirstName] = useState<string>("");
    const [lastName, setLastName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [confirmPassword, setConfirmPassword] = useState<string>("");
    // const [passwordError, setPasswordError] = useState<string>("");
    // const [username, setUsername] = useState<string>("");
    const [age, setAge] = useState<number | string>("");
    const [gender, setGender] = useState<string>("");
    const [bio, setBio] = useState<string>("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            // Password mismatch error
            alert("Passwords do not match!");
            return;
        }

        const registerData = {
            firstName,
            lastName,
            email,
            password,
            username: email,
            age: parseInt(age as string),
            gender,
            bio,
            profilePicture: "https://i.pravatar.cc/1000/",
            socialLinks: {
                twitter: `https://twitter.com/${firstName}_${lastName}_${age}`,
                facebook: `https://facebook.com/${firstName}_${lastName}_${age}`,
                instagram: `https://instagram.com/${firstName}_${lastName}_${age}`,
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
        } catch (error) {
            console.error("Error during registration:", error);
            alert("There was an error during registration. Please try again.");
        }
        setFirstName("");
        setLastName("");
        setEmail("");
        setPassword("");
        setConfirmPassword("");
        setAge("");
        setGender("");
        setBio("");
    };

    return (
        <>
            <div className="w-xl mx-auto mt-30 p-6 bg-[#fffff0] shadow-lg rounded-lg">
                <Headings
                    type="h2"
                    content="Register"
                    classname="font-bold text-5xl m-4 p-4 text-center text-[#333]"
                />

                <form
                    onSubmit={handleSubmit}
                    // className="w-full flex flex-col items-center justify-center gap-4 py-6 px-12"
                >
                    <Labels text="First Name" htmlFor="firstName" />
                    <br />
                    <Inputs
                        type="text"
                        placeholder="John"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className=""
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
                        className=""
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
                        className=""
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
                        className=""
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
                        className=""
                    />
                    <br />
                    <br />
                    <Labels text="Age" htmlFor="age" />
                    <br />
                    <Inputs
                        type="number"
                        placeholder="30"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        className=""
                    />
                    <br />
                    <br />

                    <Labels text="Gender" htmlFor="gender" />
                    <br />
                    <Dropdown
                        label="Gender"
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        options={["Male", "Female", "Other"]}
                    />
                    <br />
                    <br />

                    <Labels text="Bio" htmlFor="bio" />
                    <br />
                    <TextArea
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        placeholder="Tell us a little about yourself"
                    />
                    <br />
                    <br />
                    {/* <SubmitButton */}
                    <Buttons
                        // value="Register"
                        content="Register"
                        // type="submit"
                        // onClick={handleSubmit}
                    />
                </form>
            </div>
            <div className="w-xl mx-auto p-6 my-12 bg-[#fffff0]  shadow-lg rounded-lg">
                <p className="text-2xl text-center">
                    Already have an account ?{" "}
                    <Link
                        to="/login"
                        className="font-semibold text-[#8b6f4e] underline"
                    >
                        Log In
                    </Link>
                </p>
            </div>
        </>
    );
}

export default Register;
