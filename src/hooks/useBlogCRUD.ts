import { useState, useEffect, useRef } from "react";
import { Blog } from "../types";
import { useNavigate } from "react-router-dom";
import useAuth from "./useAuth";
import { routes } from "../constants/routes";
import { useDispatch } from "react-redux";
import {
    addBlog,
    deleteBlog,
    editBlog,
} from "../redux/features/blogs/blogSlice";
import { AppDispatch } from "../redux/app/store";

interface UseBlogFormProps {
    editingBlog?: Blog | null;
    toggleBlogForm: () => void;
}

interface BlogformData {
    title: string;
    content: string;
    category: string;
    tags: string[];
}

function useBlogSubmit({ editingBlog, toggleBlogForm }: UseBlogFormProps) {
    const [formData, setformData] = useState<BlogformData>({
        title: editingBlog?.title || "",
        content: editingBlog?.content || "",
        category: editingBlog?.category || "",
        tags: editingBlog?.tags || [],
    });
    const { user } = useAuth() ?? {};
    if (!user) {
        throw new Error("User not found");
    }
    const navigate = useNavigate();

    const dispatch = useDispatch<AppDispatch>();

    const blogTitleRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (editingBlog) {
            setformData({
                title: editingBlog.title,
                content: editingBlog.content,
                category: editingBlog.category,
                tags: editingBlog.tags,
            });
        }
    }, [editingBlog]);

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        const { name, value } = e.target;
        setformData((prevState) => ({
            ...prevState,
            [name]: value,
        }));
    };

    // const setTags = (tags: string[]) => {
    //     setformData((prevState) => ({
    //         ...prevState,
    //         tags,
    //     }));
    // };

    const setTags = (value: React.SetStateAction<string[]>) => {
        setformData((prevState) => ({
            ...prevState,
            tags: typeof value === "function" ? value(prevState.tags) : value,
        }));
    };

    const resetForm = () => {
        setformData({
            title: "",
            content: "",
            category: "",
            tags: [],
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            if (editingBlog) {
                await dispatch(
                    editBlog({
                        id: editingBlog.id || "",
                        blog: { ...editingBlog, ...formData },
                    })
                ).unwrap();
                alert("Blog updated successfully!");
            } else {
                await dispatch(
                    addBlog({
                        ...formData,
                        userId: user.id,
                        author: user.firstName + " " + user.lastName,
                        datePublished: new Date().toISOString(),
                        comments: [],
                        likes: 0,
                    })
                ).unwrap();
                alert("Blog added successfully!");
            }
            navigate(routes.blogs);
            resetForm();
            toggleBlogForm();
        } catch (error) {
            console.error("Error while submitting blog:", error);
            alert("Failed to submit blog. Please try again.");
        }
    };

    const handleDelete = async (id: string) => {
        try {
            await dispatch(deleteBlog(id)).unwrap();
            alert("Blog deleted successfully!");
            return true;
        } catch (error) {
            console.error("Error while deleting blog:", error);
            alert("Failed to delete blog. Please try again.");
            return false;
        }
    };

    return {
        formData,
        handleChange,
        handleSubmit,
        setTags,
        blogTitleRef,
        handleDelete,
    };
}

export default useBlogSubmit;
