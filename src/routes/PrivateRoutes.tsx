import { JSX } from "react";
import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function PrivateRoutes({ children }: { children: JSX.Element }) {
    const { isLoggedIn } = useAuth();
    if (!isLoggedIn) {
        return <Navigate to="/login" />;
    }
    return children;
}

export default PrivateRoutes;
