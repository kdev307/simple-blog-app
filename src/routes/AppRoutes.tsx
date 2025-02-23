import { Navigate, Route, Routes } from "react-router-dom";
import Login from "../pages/login/Login";
import PublicRoutes from "./PublicRoutes";
import PrivateRoutes from "./PrivateRoutes";
import Register from "../pages/register/Register";
import UserList from "../pages/users/UserList";
import BlogList from "../pages/blogs/BlogList";
import UserDetails from "../pages/user-details/UserDetails";
import BlogDetails from "../pages/blog-details/BlogDetails";

interface AppRoutesProps {
    isLoggedIn: boolean;
    handleLogin: () => void;
}

function AppRoutes({ isLoggedIn, handleLogin }: AppRoutesProps) {
    return (
        <Routes>
            <Route
                path="/login"
                element={
                    <PublicRoutes isLoggedIn={isLoggedIn}>
                        <Login handleLogin={handleLogin} />
                    </PublicRoutes>
                }
            />
            <Route
                path="/register"
                element={
                    <PublicRoutes isLoggedIn={isLoggedIn}>
                        <Register />
                    </PublicRoutes>
                }
            />

            <Route
                path="/users"
                element={
                    <PrivateRoutes isLoggedIn={isLoggedIn}>
                        <UserList />
                    </PrivateRoutes>
                }
            />
            <Route
                path="/user/:id"
                element={
                    <PrivateRoutes isLoggedIn={isLoggedIn}>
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
                    <PrivateRoutes isLoggedIn={isLoggedIn}>
                        <BlogDetails />
                    </PrivateRoutes>
                }
            />
            <Route
                path="/blogs"
                element={
                    <PrivateRoutes isLoggedIn={isLoggedIn}>
                        <BlogList />
                    </PrivateRoutes>
                }
            />
        </Routes>
    );
}

export default AppRoutes;
