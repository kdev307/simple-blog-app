import Headings from "../../atoms/headings/Headings";
import Labels from "../../atoms/label/Labels";
import Inputs from "../../atoms/input/Inputs";
import { Link } from "react-router-dom";
import Dropdown from "../../atoms/dropdown/Dropdown";
import TextArea from "../../atoms/textarea/TextArea";
import Buttons from "../../atoms/buttons/Buttons";
import useRegister from "../../../hooks/useRegister";
import Loader from "../../atoms/loader/Loader";
import Error from "../../atoms/errors/Error";

function Register() {
    const {
        formData,
        formErrors,
        handleChange,
        handleSubmit,
        loading,
        error,
        firstNameRef,
    } = useRegister();

    return (
        <>
            <div className="w-xl mx-auto mt-30 p-6 bg-[#fffff0] shadow-lg rounded-lg">
                <Headings
                    type="h2"
                    content="Register"
                    classname="font-bold text-5xl m-4 p-4 text-center text-[#333]"
                />

                <form onSubmit={handleSubmit}>
                    <Labels text="First Name" htmlFor="firstName" />
                    <br />
                    <Inputs
                        type="text"
                        name="firstName"
                        placeholder="John"
                        value={formData.firstName}
                        onChange={handleChange}
                        className=""
                        ref={firstNameRef}
                    />
                    {formErrors.firstName && (
                        <Error error={formErrors.firstName} />
                    )}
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
                    {formErrors.lastName && (
                        <Error error={formErrors.lastName} />
                    )}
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
                    {formErrors.email && <Error error={formErrors.email} />}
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
                    {formErrors.password && (
                        <Error error={formErrors.password} />
                    )}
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
                    {formErrors.confirmPassword && (
                        <Error error={formErrors.confirmPassword} />
                    )}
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
                    {formErrors.age && <Error error={formErrors.age} />}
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
                    {formErrors.gender && <Error error={formErrors.gender} />}
                    <br />
                    <br />

                    <Labels text="Username" htmlFor="username" />
                    <br />
                    <Inputs
                        type="text"
                        name="username"
                        placeholder="johndoe"
                        value={formData.username}
                        onChange={handleChange}
                        className=""
                    />
                    {formErrors.username && (
                        <Error error={formErrors.username} />
                    )}
                    <br />
                    <br />

                    <Labels text="Twitter ID" htmlFor="twitter" />
                    <br />
                    <Inputs
                        type="text"
                        name="twitter"
                        placeholder="@johndoe"
                        value={formData.twitter}
                        onChange={handleChange}
                        className=""
                    />
                    {formErrors.twitter && <Error error={formErrors.twitter} />}
                    <br />
                    <br />

                    <Labels text="Instagram ID" htmlFor="instagram" />
                    <br />
                    <Inputs
                        type="text"
                        name="instagram"
                        placeholder="@johndoe"
                        value={formData.instagram}
                        onChange={handleChange}
                        className=""
                    />
                    {formErrors.instagram && (
                        <Error error={formErrors.instagram} />
                    )}
                    <br />
                    <br />

                    <Labels text="Facebook ID" htmlFor="facebook" />
                    <br />
                    <Inputs
                        type="text"
                        name="facebook"
                        placeholder="johndoe"
                        value={formData.facebook}
                        onChange={handleChange}
                        className=""
                    />
                    {formErrors.facebook && (
                        <Error error={formErrors.facebook} />
                    )}
                    <br />
                    <br />

                    <Labels text="Bio" htmlFor="bio" />
                    <br />
                    <TextArea
                        name="bio"
                        value={formData.bio}
                        onChange={handleChange}
                        placeholder="Tell us a little about yourself"
                    />
                    {formErrors.bio && <Error error={formErrors.bio} />}
                    <br />
                    <br />
                    {loading && <Loader />}
                    <Buttons content="Register" disabled={loading} />
                    {error && <Error error={error} />}
                </form>
            </div>
            <div className="w-xl mx-auto p-6 my-12 bg-[#fffff0] shadow-lg rounded-lg">
                <p className="text-2xl text-center">
                    Already have an account?{" "}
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
