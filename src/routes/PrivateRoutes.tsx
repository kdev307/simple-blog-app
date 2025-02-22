import { JSX } from "react";
import { Navigate } from "react-router-dom";

interface PrivateProps {
    isLoggedIn: boolean;
    children: JSX.Element;
}

function PrivateRoutes({ isLoggedIn, children }: PrivateProps) {
    if (!isLoggedIn) {
        return <Navigate to="/login" />;
    }
    return children;
}

export default PrivateRoutes;
