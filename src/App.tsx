import { useEffect, useState } from "react";
import "./App.css";
import Footer from "./molecules/footer/Footer";
import Header from "./molecules/header/Header";
import UserList from "./pages/users/UserList";
// import Headings from "./atoms/headings/Headings";
import Login from "./pages/login/Login";
import Register from "./pages/register/Register";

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
        <>
            {/* <Headings type="h1" content="Hello World" /> */}
            <Header isLoggedIn={isLoggedIn} handleLogout={handleLogout} />
            {/* <Login /> */}
            {isLoggedIn ? <UserList /> : <Login handleLogin={handleLogin} />}
            <Register />
            <Footer />
        </>
    );
}

export default App;
