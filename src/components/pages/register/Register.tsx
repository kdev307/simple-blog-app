import Headings from "../../atoms/headings/Headings";
import Labels from "../../atoms/label/Labels";
import Inputs from "../../atoms/input/Inputs";
import { Link } from "react-router-dom";
// import Dropdown from "../../atoms/dropdown/Dropdown";
import TextArea from "../../atoms/textarea/TextArea";
import Buttons from "../../atoms/buttons/Buttons";
import useRegister from "../../../hooks/useRegister";
import Loader from "../../atoms/loader/Loader";
import Error from "../../atoms/errors/Error";
import GoogleSignInButton from "../../atoms/buttons/SignInWithGoogle";

function Register() {
    const {
        formData,
        formErrors,
        handleChange,
        handleSubmit,
        handleGoogleSignUp,
        loading,
        error,
        firstNameRef,
    } = useRegister();

    return (
        <>
            <div className="w-3/4 max-w-4xl mx-auto mt-30 p-8 bg-[#fffff0] shadow-lg rounded-lg">
                <Headings
                    type="h2"
                    content="Register"
                    classname="font-bold text-5xl p-6 text-center text-[#333]"
                />

                <form onSubmit={handleSubmit}>
                    <div className="flex space-x-6 mb-6">
                        <div className="flex-1">
                            <Labels text="First Name" htmlFor="firstName" />
                            <Inputs
                                type="text"
                                name="firstName"
                                placeholder="John"
                                value={formData.firstName}
                                onChange={handleChange}
                                ref={firstNameRef}
                            />
                            {formErrors.firstName && (
                                <Error error={formErrors.firstName} />
                            )}
                        </div>
                        <div className="flex-1">
                            <Labels text="Last Name" htmlFor="lastName" />
                            <Inputs
                                type="text"
                                name="lastName"
                                placeholder="Doe"
                                value={formData.lastName}
                                onChange={handleChange}
                            />
                            {formErrors.lastName && (
                                <Error error={formErrors.lastName} />
                            )}
                        </div>
                    </div>
                    <div className="mb-6">
                        <Labels text="Email" htmlFor="email" />
                        <Inputs
                            type="email"
                            name="email"
                            placeholder="john.doe@example.com"
                            value={formData.email}
                            onChange={handleChange}
                        />
                        {formErrors.email && <Error error={formErrors.email} />}
                    </div>

                    <div className="flex space-x-6 mb-6">
                        <div className="flex-1">
                            <Labels text="Password" htmlFor="password" />
                            <Inputs
                                type="password"
                                name="password"
                                placeholder="Enter password"
                                value={formData.password}
                                onChange={handleChange}
                            />
                            {formErrors.password && (
                                <Error error={formErrors.password} />
                            )}
                        </div>
                        <div className="flex-1">
                            <Labels
                                text="Confirm Password"
                                htmlFor="confirmPassword"
                            />
                            <Inputs
                                type="password"
                                name="confirmPassword"
                                placeholder="Re-enter password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                            />
                            {formErrors.confirmPassword && (
                                <Error error={formErrors.confirmPassword} />
                            )}
                        </div>
                    </div>

                    {/* <div className="flex space-x-6 mb-6">
                        <div className="flex-1">
                            <Labels text="Age" htmlFor="age" />
                            <Inputs
                                type="number"
                                name="age"
                                placeholder="30"
                                value={formData.age}
                                onChange={handleChange}
                                className=""
                            />
                            {formErrors.age && <Error error={formErrors.age} />}
                        </div>
                        <div className="flex-1">
                            <Labels text="Gender" htmlFor="gender" />
                            <Dropdown
                                label=""
                                name="gender"
                                value={formData.gender}
                                onChange={handleChange}
                                options={["Male", "Female", "Other"]}
                            />
                            {formErrors.gender && (
                                <Error error={formErrors.gender} />
                            )}
                        </div>
                    </div> */}

                    <div className="mb-6">
                        <Labels text="Bio" htmlFor="bio" />
                        <TextArea
                            name="bio"
                            value={formData.bio}
                            onChange={handleChange}
                            placeholder="Tell us a little about yourself"
                        />
                        {formErrors.bio && <Error error={formErrors.bio} />}
                    </div>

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
                    <div className="flex items-center justify-center my-8">
                        <div className="flex-grow border-t border-gray-300"></div>
                        <span className="mx-4 text-xl font-semibold text-gray-600">
                            OR
                        </span>
                        <div className="flex-grow border-t border-gray-300"></div>
                    </div>
                    <GoogleSignInButton onClick={handleGoogleSignUp} />
                </form>
            </div>

            <div className="w-3/4 max-w-4xl mx-auto p-6 my-12 bg-[#fffff0] shadow-lg rounded-lg">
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
