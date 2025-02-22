import { useEffect, useState } from "react";
import "./App.css";
import Footer from "./molecules/footer/Footer";
import Header from "./molecules/header/Header";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

    useEffect(() => {
        const userLoggedIn = sessionStorage.getItem("isLoggedIn");
        if (userLoggedIn === "true") setIsLoggedIn(true);
    }, []);

    const handleLogin = (): void => {
        setIsLoggedIn(true);
        sessionStorage.setItem("isLoggedIn", "true");
    };

    const handleLogout = (): void => {
        setIsLoggedIn(false);
        sessionStorage.setItem("isLoggedIn", "false");
    };

    return (
        <BrowserRouter>
            <Header isLoggedIn={isLoggedIn} handleLogout={handleLogout} />
            <div className="body">
                <AppRoutes isLoggedIn={isLoggedIn} handleLogin={handleLogin} />
            </div>
            <Footer />
        </BrowserRouter>
    );
}

export default App;
