import { JSX } from "react";

interface LayoutProps {
    className?: string;
    children: JSX.Element;
}

function Layout({ children, className }: LayoutProps) {
    return <div className={className}>{children}</div>;
}

export default Layout;
