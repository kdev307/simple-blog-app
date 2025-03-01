// import { useEffect, useState } from "react";
import "./App.css";
import Footer from "./components/molecules/footer/Footer";
import Header from "./components/molecules/header/Header";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import { AuthProvider } from "./context/AuthContext";
import { BlogProvider } from "./context/BlogContext";

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Header />
                <BlogProvider>
                    <AppRoutes />
                </BlogProvider>
                <Footer />
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
