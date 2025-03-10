import { useEffect } from "react";
// import { Blog } from "../types";
// import { fetchBlogsRequest } from "../api/getRequests";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../redux/app/store";
import { fetchBlogs } from "../redux/features/blogs/blogSlice";

function useFetchBlogs() {
    // Context API implementation

    // const [blogs, setBlogs] = useState<Blog[]>([]);
    // const [loading, setLoading] = useState<boolean>(false);
    // const [error, setError] = useState<string | null>(null);

    // useEffect(() => {
    //     const getBlogs = async () => {
    //         try {
    //             setLoading(true);
    //             const blogs = await fetchBlogsRequest();
    //             setBlogs(blogs);
    //         } catch (error) {
    //             console.error("Error fetching blogs:", error);
    //             setError("Failed to fetch blogs. Please try again.");
    //         } finally {
    //             setLoading(false);
    //         }
    //     };

    //     getBlogs();
    // }, []);

    const dispatch = useDispatch<AppDispatch>();
    // const { user } = useAuth();
    const { blogList, loading, error } = useSelector(
        (state: RootState) => state.blogsList
    );

    useEffect(() => {
        dispatch(fetchBlogs());
    }, [dispatch]);

    return { blogList, loading, error };
}

export default useFetchBlogs;
