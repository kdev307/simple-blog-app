import Headings from "../../atoms/headings/Headings";
import Labels from "../../atoms/label/Labels";
import Inputs from "../../atoms/input/Inputs";
import { Link } from "react-router-dom";
import Dropdown from "../../atoms/dropdown/Dropdown";
import TextArea from "../../atoms/textarea/TextArea";
import Buttons from "../../atoms/buttons/Buttons";
import useRegister from "../../hooks/useRegister";

function Register() {
    const { formData, handleChange, handleSubmit } = useRegister();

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
                        name="firstName"
                        placeholder="John"
                        value={formData.firstName}
                        onChange={handleChange}
                        className=""
                    />
                    <br />
                    <br />

                    <Labels text="Last Name" htmlFor="lastName" />
                    <br />
                    <Inputs
                        type="text"
                        name="lastName"
                        placeholder="Doe"
                        value={formData.lastName}
                        onChange={handleChange}
                        className=""
                    />
                    <br />
                    <br />

                    <Labels text="Email" htmlFor="email" />
                    <br />
                    <Inputs
                        type="email"
                        placeholder="john.doe@example.com"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className=""
                    />
                    <br />
                    <br />

                    <Labels text="Password" htmlFor="password" />
                    <br />
                    <Inputs
                        type="password"
                        name="password"
                        placeholder="Enter password"
                        value={formData.password}
                        onChange={handleChange}
                        className=""
                    />
                    <br />
                    <br />

                    <Labels text="Confirm Password" htmlFor="confirmPassword" />
                    <br />
                    <Inputs
                        type="password"
                        name="confirmPassword"
                        placeholder="Re-enter password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className=""
                    />
                    <br />
                    <br />
                    <Labels text="Age" htmlFor="age" />
                    <br />
                    <Inputs
                        type="number"
                        name="age"
                        placeholder="30"
                        value={formData.age}
                        onChange={handleChange}
                        className=""
                    />
                    <br />
                    <br />

                    <Labels text="Gender" htmlFor="gender" />
                    <br />
                    <Dropdown
                        label="Gender"
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        options={["Male", "Female", "Other"]}
                    />
                    <br />
                    <br />

                    <Labels text="Bio" htmlFor="bio" />
                    <br />
                    <TextArea
                        value={formData.bio}
                        onChange={handleChange}
                        placeholder="Tell us a little about yourself"
                    />
                    <br />
                    <br />
                    <Buttons content="Register" />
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
