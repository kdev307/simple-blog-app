import { Navigate, Route, Routes } from "react-router-dom";
import Login from "../components/pages/login/Login";
import Register from "../components/pages/register/Register";
import UserList from "../components/pages/users/UserList";
import BlogList from "../components/pages/blogs/BlogList";
import UserDetails from "../components/pages/user-details/UserDetails";
import BlogDetails from "../components/pages/blog-details/BlogDetails";
import Home from "../components/pages/home/Home";
import Layout from "../components/layouts/Layout";
import { routes } from "../constants/routes";
import AuthRoutes from "./AuthRoutes";
import useAuth from "../hooks/useAuth";
import { Provider } from "react-redux";
import { store } from "../redux/app/store";

function AppRoutes() {
    const { user } = useAuth();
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
                    <Provider store={store}>
                        <AuthRoutes isPrivate={true}>
                            <UserList />
                        </AuthRoutes>
                    </Provider>
                }
            />
            <Route
                path={`${routes.users}/:id`}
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
                        <Layout className="min-h-[69.8rem]">
                            <BlogDetails />
                        </Layout>
                    </AuthRoutes>
                }
            />
            <Route
                path={routes.blogs}
                element={
                    <Provider store={store}>
                        <AuthRoutes isPrivate={true}>
                            <BlogList />
                        </AuthRoutes>
                    </Provider>
                }
            />
        </Routes>
    );
}

export default AppRoutes;
