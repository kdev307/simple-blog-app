import { useEffect, useState } from "react";
import { Blog } from "../types";
import { fetchBlogDetails } from "../api/getRequests";

function useFetchBlogDetails(id: string) {
    const [blog, setBlog] = useState<Blog | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const getBlogDetails = async () => {
            try {
                setLoading(true);
                const blogDetails = await fetchBlogDetails(id);
                setBlog(blogDetails);
            } catch (error) {
                console.error("Error fetching blog details:", error);
                setError("Failed to fetch blog details. Please try again.");
            } finally {
                setLoading(false);
            }
        };
        getBlogDetails();
    }, [id]);

    return { blog, loading, error };
}

export default useFetchBlogDetails;
