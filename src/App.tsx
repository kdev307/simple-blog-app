// import { useEffect, useState } from "react";
import "./App.css";
import Footer from "./molecules/footer/Footer";
import Header from "./molecules/header/Header";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import { AuthProvider } from "./context/AuthContext";
import { BlogProvider } from "./context/BlogContext";

function App() {
    // const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

    // useEffect(() => {
    //     const userLoggedIn = sessionStorage.getItem("isLoggedIn");
    //     if (userLoggedIn === "true") setIsLoggedIn(true);
    // }, []);

    // const handleLogin = (): void => {
    //     setIsLoggedIn(true);
    //     sessionStorage.setItem("isLoggedIn", "true");
    // };

    // const handleLogout = (): void => {
    //     setIsLoggedIn(false);
    //     sessionStorage.setItem("isLoggedIn", "false");
    // };

    return (
        <AuthProvider>
            <BrowserRouter>
                <Header />
                <div className="body">
                    <BlogProvider>
                        <AppRoutes />
                    </BlogProvider>
                </div>
                <Footer />
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
