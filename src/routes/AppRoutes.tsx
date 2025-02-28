import { Navigate, Route, Routes } from "react-router-dom";
import Login from "../pages/login/Login";
import PublicRoutes from "./PublicRoutes";
import PrivateRoutes from "./PrivateRoutes";
import Register from "../pages/register/Register";
import UserList from "../pages/users/UserList";
import BlogList from "../pages/blogs/BlogList";
import UserDetails from "../pages/user-details/UserDetails";
import BlogDetails from "../pages/blog-details/BlogDetails";
import useAuth from "../hooks/useAuth";
import Home from "../pages/home/Home";
import Layout from "../layouts/Layout";
import { routes } from "../constants/routes";

function AppRoutes() {
    const { isLoggedIn } = useAuth();
    return (
        <Routes>
            <Route
                path={routes.home}
                element={
                    <PrivateRoutes>
                        <Layout className="min-h-[70rem]">
                            <Home />
                        </Layout>
                    </PrivateRoutes>
                }
            />
            <Route
                path={routes.login}
                element={
                    <PublicRoutes>
                        <Layout className="min-h-[62.4rem]">
                            <Login />
                        </Layout>
                    </PublicRoutes>
                }
            />
            <Route
                path={routes.register}
                element={
                    <PublicRoutes>
                        <Register />
                    </PublicRoutes>
                }
            />

            <Route
                path={routes.users}
                element={
                    <PrivateRoutes>
                        <UserList />
                    </PrivateRoutes>
                }
            />
            <Route
                path={`${routes.userDetail}/:id`}
                element={
                    <PrivateRoutes>
                        <Layout className="min-h-[69.8rem]">
                            <UserDetails />
                        </Layout>
                    </PrivateRoutes>
                }
            />
            <Route
                path={routes.home}
                element={
                    isLoggedIn ? (
                        <Navigate to={routes.home} />
                    ) : (
                        <Navigate to={routes.login} />
                    )
                }
            />
            <Route
                path={`${routes.blogDetail}/:id`}
                element={
                    <PrivateRoutes>
                        <Layout className="min-h-[69.8rem]">
                            <BlogDetails />
                        </Layout>
                    </PrivateRoutes>
                }
            />
            <Route
                path={routes.blogs}
                element={
                    <PrivateRoutes>
                        <BlogList />
                    </PrivateRoutes>
                }
            />
        </Routes>
    );
}

export default AppRoutes;
