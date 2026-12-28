import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "../components/layouts/Layout";
import { routes } from "../constants/routes";
import AuthRoutes from "./AuthRoutes";
import { lazy, Suspense } from "react";
import Loader from "../components/atoms/loader/Loader";
import useAuth from "../hooks/useAuth";

const Login = lazy(() => import("../components/pages/login/Login"));
const Register = lazy(() => import("../components/pages/register/Register"));
const UserList = lazy(() => import("../components/pages/users/UserList"));
const BlogList = lazy(() => import("../components/pages/blogs/BlogList"));
const UserDetails = lazy(
    () => import("../components/pages/user-details/UserDetails")
);
const BlogDetails = lazy(
    () => import("../components/pages/blog-details/BlogDetails")
);
const Home = lazy(() => import("../components/pages/home/Home"));

function AppRoutes() {
    const { user } = useAuth();
    return (
        <Layout>
            <Suspense fallback={<Loader />}>
                <Routes>
                    <Route
                        path={routes.home}
                        element={
                            <AuthRoutes isPrivate={true}>
                                <Home />
                            </AuthRoutes>
                        }
                    />
                    <Route
                        path={routes.login}
                        element={
                            <AuthRoutes isPrivate={false}>
                                <Login />
                            </AuthRoutes>
                        }
                    />
                    <Route
                        path={routes.register}
                        element={
                            <AuthRoutes isPrivate={false}>
                                <Register />
                            </AuthRoutes>
                        }
                    />
                    <Route
                        path={routes.users}
                        element={
                            <AuthRoutes isPrivate={true}>
                                <UserList />
                            </AuthRoutes>
                        }
                    />
                    <Route
                        path={`${routes.users}/:id`}
                        element={
                            <AuthRoutes isPrivate={true}>
                                <UserDetails />
                            </AuthRoutes>
                        }
                    />
                    <Route
                        path={routes.home}
                        element={
                            user ? (
                                <Navigate to={routes.home} />
                            ) : (
                                <Navigate to={routes.login} />
                            )
                        }
                    />
                    <Route
                        path={`${routes.blogs}/:id`}
                        element={
                            <AuthRoutes isPrivate={true}>
                                <BlogDetails />
                            </AuthRoutes>
                        }
                    />
                    <Route
                        path={routes.blogs}
                        element={
                            <AuthRoutes isPrivate={true}>
                                <BlogList />
                            </AuthRoutes>
                        }
                    />
                </Routes>
            </Suspense>
        </Layout>
    );
}

export default AppRoutes;
