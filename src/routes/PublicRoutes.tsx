import { JSX } from "react";
import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function PublicRoutes({ children }: { children: JSX.Element }) {
    const { isLoggedIn } = useAuth();
    if (isLoggedIn) {
        return <Navigate to="/" />;
    }
    return children;
}

export default PublicRoutes;
