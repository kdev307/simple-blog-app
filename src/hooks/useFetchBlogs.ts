import { useEffect, useState } from "react";
import { Blog } from "../types";
import { fetchBlogsRequest } from "../api/getRequests";

function useFetchBlogs() {
    const [blogs, setBlogs] = useState<Blog[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const getBlogs = async () => {
            try {
                setLoading(true);
                const blogs = await fetchBlogsRequest();
                setBlogs(blogs);
            } catch (error) {
                console.error("Error fetching blogs:", error);
                setError("Failed to fetch blogs. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        getBlogs();
    }, []);

    return { blogs, loading, error };
}

export default useFetchBlogs;
