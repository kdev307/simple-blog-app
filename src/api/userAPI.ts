import { routes } from "../constants/routes";
import { User } from "../types";
import API from "../utils/api";

export const createUser = async (user: User): Promise<User> => {
    const response = await API.post(routes.users, user);
    return response.data;
};

export const fetchUserList = async (): Promise<User[]> => {
    const response = await API.get(routes.users);
    return response.data;
};

export const fetchUserDetails = async (id: string): Promise<User> => {
    const response = await API.get(`${routes.users}/${id}`);
    return response.data;
};

// export const updateUserDetails = async (
//     id: string,
//     updatedUser: User
// ): Promise<User> => {
//     const response = await API.put(`${routes.users}/${id}`, updatedUser);
//     return response.data;
// };

// export const deleteUser = async (id: string): Promise<void> => {
//     await API.delete(`${routes.users}/${id}`);
// };
