import { routes } from "../constants/routes";
import { Blog, NewBlog } from "../types";
import API from "../utils/api";

export const fetchBlogsList = async (): Promise<Blog[]> => {
    const response = await API.get(routes.blogs);
    return response.data;
};

export const fetchBlogDetails = async (id: string): Promise<Blog> => {
    const response = await API.get(`${routes.blogs}/${id}`);
    return response.data;
};

export const createBlog = async (blog: NewBlog): Promise<Blog> => {
    const response = await API.post(routes.blogs, blog);
    return response.data;
};

export const updateBlog = async (id: string, blog: Blog): Promise<Blog> => {
    const response = await API.put(`${routes.blogs}/${id}`, blog);
    return response.data;
};

export const removeBlog = async (id: string): Promise<void> => {
    await API.delete(`${routes.blogs}/${id}`);
};
