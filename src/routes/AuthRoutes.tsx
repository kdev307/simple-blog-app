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
    const { user } = useAuth();

    if (isPrivate && !user) {
        return <Navigate to={routes.login} />;
    }

    if (!isPrivate && user) {
        return <Navigate to={routes.home} />;
    }

    return children;
}

export default AuthRoutes;
