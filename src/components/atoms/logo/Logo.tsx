import { Link } from "react-router-dom";
import Headings from "../headings/Headings";
import { routes } from "../../../constants/routes";

function Logo() {
    return (
        <Link to={routes.home}>
            <Headings
                type="h1"
                content="Company Logo"
                classname="font-bold text-5xl m-4 p-4 text-[#d67e3e]"
            />
        </Link>
    );
}

export default Logo;
