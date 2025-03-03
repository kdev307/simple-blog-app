import API from "../utils/api";
import { Blog, User } from "../types";

export const fetchBlogsByUserId = async (userId: string): Promise<Blog[]> => {
    try {
        const response = await API.get(`/blogs?userId=${userId}`);
        return response.data;
    } catch (error) {
        console.error("Error fetching blogs:", error);
        throw new Error("Error fetching blogs");
    }
};

export const fetchUserData = async (userId: string): Promise<User> => {
    try {
        const response = await API.get(`/users/${userId}`);
        return response.data;
    } catch (error) {
        console.error("Error fetching user data:", error);
        throw new Error("Error fetching user data");
    }
};
