import { Navigate, Route, Routes } from "react-router-dom";
// import Login from "../components/pages/login/Login";
// import Register from "../components/pages/register/Register";
// import UserList from "../components/pages/users/UserList";
// import BlogList from "../components/pages/blogs/BlogList";
// import UserDetails from "../components/pages/user-details/UserDetails";
// import BlogDetails from "../components/pages/blog-details/BlogDetails";
// import Home from "../components/pages/home/Home";
import Layout from "../components/layouts/Layout";
import { routes } from "../constants/routes";
import AuthRoutes from "./AuthRoutes";
// import useAuth from "../hooks/useAuth";
import { lazy, Suspense } from "react";
import Header from "../components/molecules/header/Header";
import Footer from "../components/molecules/footer/Footer";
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
        <Suspense fallback={<Loader />}>
            <Header />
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
                            <Layout className="min-h-[69.8rem]">
                                <UserList />
                            </Layout>
                        </AuthRoutes>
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
                        <AuthRoutes isPrivate={true}>
                            <Layout className="min-h-[69.8rem]">
                                <BlogList />
                            </Layout>
                        </AuthRoutes>
                    }
                />
            </Routes>
            <Footer />
        </Suspense>
    );
}

export default AppRoutes;
