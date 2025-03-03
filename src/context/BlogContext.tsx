import React, { createContext, useState, useEffect } from "react";
import API from "../utils/api";
import { Blog } from "../types";
import { fetchBlogsRequest } from "../api/getRequests";

interface BlogContextType {
    blogs: Blog[];
    loading: boolean;
    error: string | null;
    fetchBlogs: () => void;
    addBlog: (blog: Blog) => void;
    editBlog: (id: string, updatedBlog: Blog) => void;
    deleteBlog: (id: string) => void;
}

const BlogContext = createContext<BlogContextType | undefined>(undefined);

function BlogProvider({ children }: { children: React.ReactNode }) {
    const [blogs, setBlogs] = useState<Blog[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchBlogs();
    }, [blogs]);

    const fetchBlogs = async () => {
        try {
            // const response = await API.get("/blogs");
            // setBlogs(response.data);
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

    const addBlog = async (blog: Blog) => {
        try {
            const response = await API.post("/blogs", blog);
            setBlogs((prevBlogs) => [...prevBlogs, response.data]);
        } catch (error) {
            console.error("Error adding blog:", error);
        }
    };

    const editBlog = async (id: string, updatedBlog: Blog) => {
        try {
            const response = await API.put(`/blogs/${id}`, updatedBlog);
            setBlogs((prevBlogs) =>
                prevBlogs.map((blog) => (blog.id === id ? response.data : blog))
            );
        } catch (error) {
            console.error("Error editing blog:", error);
        }
    };

    const deleteBlog = async (id: string) => {
        try {
            await API.delete(`/blogs/${id}`);
            setBlogs((prevBlogs) => prevBlogs.filter((blog) => blog.id !== id));
        } catch (error) {
            console.error("Error deleting blog:", error);
        }
    };

    return (
        <BlogContext.Provider
            value={{
                blogs,
                fetchBlogs,
                addBlog,
                editBlog,
                deleteBlog,
                loading,
                error,
            }}
        >
            {children}
        </BlogContext.Provider>
    );
}

export { BlogContext, BlogProvider };
