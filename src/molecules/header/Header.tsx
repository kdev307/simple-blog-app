import { Link } from "react-router-dom";
import Buttons from "../../atoms/buttons/Buttons";
import Logo from "../../atoms/logo/Logo";

interface HeaderProps {
    isLoggedIn: boolean;
    handleLogout: () => void;
}

function Header({ isLoggedIn, handleLogout }: HeaderProps) {
    return (
        <div className="px-4 py-2 flex items-center justify-between">
            <Logo />
            {isLoggedIn && (
                <ul className="flex items-center justify-center gap-8">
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
                        <Buttons content="Log In" />
                        <Buttons content="Sign Up" />
                    </>
                ) : (
                    <Buttons content="Log Out" onClick={handleLogout} />
                )}
            </div>
        </div>
    );
}

export default Header;
