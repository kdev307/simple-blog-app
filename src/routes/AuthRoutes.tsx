import { JSX } from "react";
import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { routes } from "../constants/routes";

function AuthRoutes({
    children,
    isPrivate,
}: {
    children: JSX.Element;
    isPrivate: boolean;
}) {
    const { isLoggedIn } = useAuth();

    if (isPrivate && !isLoggedIn) {
        return <Navigate to={routes.login} />;
    }

    if (!isPrivate && isLoggedIn) {
        return <Navigate to={routes.home} />;
    }

    return children;
}

export default AuthRoutes;
