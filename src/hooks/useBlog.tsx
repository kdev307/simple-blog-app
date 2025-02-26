import { useContext } from "react";
import { BlogContext } from "../context/BlogContext";

function useBlog() {
    const context = useContext(BlogContext);
    if (!context) {
        throw new Error("useBlogContext must be used within a BlogProvider");
    }
    return context;
}

export default useBlog;
