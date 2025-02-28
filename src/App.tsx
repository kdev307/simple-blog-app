// import { useEffect, useState } from "react";
import "./App.css";
import Footer from "./molecules/footer/Footer";
import Header from "./molecules/header/Header";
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
