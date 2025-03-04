import { routes } from "../constants/routes";
import { Blog, User } from "../types";
import API from "../utils/api";

export const fetchUserList = async (): Promise<User[]> => {
    const response = await API.get(routes.users);
    return response.data;
};

export const fetchUserDetails = async (id: string): Promise<User> => {
    const response = await API.get(`${routes.users}/${id}`);
    return response.data;
};

export const fetchBlogsRequest = async (): Promise<Blog[]> => {
    const response = await API.get(routes.blogs);
    return response.data;
};

export const fetchBlogDetails = async (id: string): Promise<Blog> => {
    const response = await API.get(`${routes.blogs}/${id}`);
    return response.data;
};
