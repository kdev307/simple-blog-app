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

function AppRoutes() {
    const { isLoggedIn } = useAuth();
    return (
        <Routes>
            <Route
                path="/"
                element={
                    <PrivateRoutes>
                        <Home />
                    </PrivateRoutes>
                }
            />
            <Route
                path="/login"
                element={
                    <PublicRoutes>
                        <Login />
                    </PublicRoutes>
                }
            />
            <Route
                path="/register"
                element={
                    <PublicRoutes>
                        <Register />
                    </PublicRoutes>
                }
            />

            <Route
                path="/users"
                element={
                    <PrivateRoutes>
                        <UserList />
                    </PrivateRoutes>
                }
            />
            <Route
                path="/user/:id"
                element={
                    <PrivateRoutes>
                        <UserDetails />
                    </PrivateRoutes>
                }
            />
            <Route
                path="/"
                element={
                    isLoggedIn ? <Navigate to="/" /> : <Navigate to="/login" />
                }
            />
            <Route
                path="/blog/:id"
                element={
                    <PrivateRoutes>
                        <BlogDetails />
                    </PrivateRoutes>
                }
            />
            <Route
                path="/blogs"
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
