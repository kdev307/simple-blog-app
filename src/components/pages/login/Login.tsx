import Headings from "../../atoms/headings/Headings";
import Inputs from "../../atoms/input/Inputs";
import Labels from "../../atoms/label/Labels";
import { Link } from "react-router-dom";
import Buttons from "../../atoms/buttons/Buttons";
import useLogin from "../../../hooks/useLogin";
import Loader from "../../atoms/loader/Loader";
import Error from "../../atoms/errors/Error";
import { routes } from "../../../constants/routes";
import GoogleSignInButton from "../../atoms/buttons/SignInWithGoogle";

function Login() {
    const {
        formData,
        loading,
        error,
        handleChange,
        handleSubmit,
        handleGoogleLogin,
        emailRef,
    } = useLogin();
    return (
        <>
            <div className="w-xl mx-auto mt-30 p-6 bg-[#fffff0] shadow-lg rounded-lg">
                <Headings
                    type="h1"
                    content="Login"
                    classname="font-bold text-5xl m-4 p-4 text-center text-[#333]"
                />
                <form onSubmit={handleSubmit}>
                    <Labels text="Email" htmlFor="email" />
                    <br />
                    <Inputs
                        type="email"
                        name="email"
                        placeholder="john.doe@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        ref={emailRef}
                    />
                    <br />
                    <br />

                    <Labels text="Password" htmlFor="password" />
                    <br />
                    <Inputs
                        type="password"
                        name="password"
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleChange}
                    />
                    <br />
                    <br />
                    {loading && <Loader />}
                    {error && <Error error={error} />}
                    <Buttons content="Login" />
                </form>
                <div className="flex items-center justify-center my-8">
                    <div className="flex-grow border-t border-gray-300"></div>
                    <span className="mx-4 text-xl font-semibold text-gray-600">
                        OR
                    </span>
                    <div className="flex-grow border-t border-gray-300"></div>
                </div>
                <GoogleSignInButton onClick={handleGoogleLogin} />
            </div>
            <div className="w-xl mx-auto p-6 my-12 bg-[#fffff0]  shadow-lg rounded-lg">
                <p className="text-2xl text-center">
                    Don't have an account ?{" "}
                    <Link
                        to={routes.register}
                        className="font-semibold text-[#8b6f4e] underline"
                    >
                        Register
                    </Link>
                </p>
            </div>
        </>
    );
}

export default Login;
