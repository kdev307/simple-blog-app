import { Link } from "react-router-dom";
import Buttons from "../../atoms/buttons/Buttons";
import Logo from "../../atoms/logo/Logo";

interface HeaderProps {
    isLoggedIn: boolean;
    handleLogout: () => void;
}

function Header({ isLoggedIn, handleLogout }: HeaderProps) {
    return (
        <div className="px-6 py-3 flex items-center justify-between shadow-lg shadow-[#d1a6a1]">
            <Logo />
            {isLoggedIn && (
                <ul className=" px-4 flex items-center justify-center gap-24 text-3xl font-medium">
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                    <li>
                        <Link to="/users">Users</Link>
                    </li>
                    <li>
                        <Link to="/blogs">Blogs</Link>
                    </li>
                </ul>
            )}
            <div className="flex items-center justify-center gap-8">
                {!isLoggedIn ? (
                    <>
                        <Link to="/login">
                            <Buttons content="Log In" />
                        </Link>
                        <Link to="/register">
                            <Buttons content="Sign Up" />
                        </Link>
                    </>
                ) : (
                    <Buttons content="Log Out" onClick={handleLogout} />
                )}
            </div>
        </div>
    );
}

export default Header;
