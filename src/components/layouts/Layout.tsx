import { ReactNode } from "react";
import Header from "../molecules/header/Header";
import Footer from "../molecules/footer/Footer";

interface LayoutProps {
    children: ReactNode;
}

function Layout({ children }: LayoutProps) {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
        </div>
    );
}

export default Layout;
