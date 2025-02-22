import Headings from "../../atoms/headings/Headings";
import Logo from "../../atoms/logo/Logo";

function Footer() {
    return (
        <footer className="px-8 py-4 flex items-center justify-between bg-black">
            <Logo />
            <Headings
                type="h4"
                content={`© ${new Date().getFullYear()} "Company Name"
                        .All Rights Reserved`}
                classname="text-2xl font-normal text-gray-300"
            />
        </footer>
    );
}

export default Footer;
