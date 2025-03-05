import { useState, useEffect } from "react";
import API from "../utils/api";
import { Blog } from "../types";
import { routes } from "../constants/routes";

function useFetchUserBlogs(userId: string) {
    const [blogs, setBlogs] = useState<Blog[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>("");

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                setLoading(true);
                const response = await API.get(
                    `${routes.blogs}?userId=${userId}`
                );
                setBlogs(response.data);
            } catch (error) {
                setError("Error fetching blogs. Please try again later.");
                console.error("Error fetching blogs:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchBlogs();
    }, [userId]);

    return { blogs, loading, error };
}

export default useFetchUserBlogs;
