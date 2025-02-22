import { JSX } from "react";
import { Navigate } from "react-router-dom";

interface PublicProps {
    isLoggedIn: boolean;
    children: JSX.Element;
}

function PrivateRoutes({ isLoggedIn, children }: PublicProps) {
    if (isLoggedIn) {
        return <Navigate to="/login" />;
    }
    return children;
}

export default PrivateRoutes;
