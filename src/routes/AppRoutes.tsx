import { Navigate, Route, Routes } from "react-router-dom";
import Login from "../pages/login/Login";
import Register from "../pages/register/Register";
import UserList from "../pages/users/UserList";
import BlogList from "../pages/blogs/BlogList";
import UserDetails from "../pages/user-details/UserDetails";
import BlogDetails from "../pages/blog-details/BlogDetails";
import Home from "../pages/home/Home";
import Layout from "../layouts/Layout";
import { routes } from "../constants/routes";
import AuthRoutes from "./AuthRoutes";
import useAuth from "../hooks/useAuth";

function AppRoutes() {
    const { isLoggedIn } = useAuth();
    return (
        <Routes>
            <Route
                path={routes.home}
                element={
                    <AuthRoutes isPrivate={true}>
                        <Layout className="min-h-[70rem]">
                            <Home />
                        </Layout>
                    </AuthRoutes>
                }
            />
            <Route
                path={routes.login}
                element={
                    <AuthRoutes isPrivate={false}>
                        <Layout className="min-h-[62.4rem]">
                            <Login />
                        </Layout>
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
                path={`${routes.userDetail}/:id`}
                element={
                    <AuthRoutes isPrivate={true}>
                        <Layout className="min-h-[69.8rem]">
                            <UserDetails />
                        </Layout>
                    </AuthRoutes>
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
                    <AuthRoutes isPrivate={true}>
                        <Layout className="min-h-[69.8rem]">
                            <BlogDetails />
                        </Layout>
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
    );
}

export default AppRoutes;
