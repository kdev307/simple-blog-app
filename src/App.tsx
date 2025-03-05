import "./App.css";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import { AuthProvider } from "./context/AuthContext";
import { BlogProvider } from "./context/BlogContext";
import { Provider } from "react-redux";
import { store } from "./redux/app/store";

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Provider store={store}>
                    <BlogProvider>
                        <AppRoutes />
                    </BlogProvider>
                </Provider>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
