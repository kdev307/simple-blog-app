import { Link } from "react-router-dom";
import Buttons from "../../atoms/buttons/Buttons";
import Logo from "../../atoms/logo/Logo";
import useAuth from "../../../hooks/useAuth";
import { routes } from "../../../constants/routes";

function Header() {
    const { user, logout } = useAuth();
    return (
        <header className="sticky top-0 z-40 px-6 py-3 flex items-center justify-between bg-[#f9f3e9] shadow-lg shadow-[#d1a6a1]">
            <Logo />
            {user && (
                <ul className=" px-4 flex items-center justify-center gap-24 text-3xl font-medium">
                    <li>
                        <Link to={routes.home}>Home</Link>
                    </li>
                    <li>
                        <Link to={routes.users}>Users</Link>
                    </li>
                    <li>
                        <Link to={routes.blogs}>Blogs</Link>
                    </li>
                </ul>
            )}
            <div className="flex items-center justify-center gap-8">
                
                {user && <Buttons content="Log Out" onClick={logout} />}
            </div>
        </header>
    );
}

export default Header;
