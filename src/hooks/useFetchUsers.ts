import { useEffect, useState } from "react";
import { User } from "../types";
import { fetchUsers } from "../api/getRequests";

function useFetchUsers() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const getUsers = async () => {
            try {
                setLoading(true);
                const users = await fetchUsers();
                setUsers(users);
            } catch (error) {
                console.error("Error fetching users:", error);
                setError("Failed to fetch users. Please try again.");
            } finally {
                setLoading(false);
            }
        };
        getUsers();
    }, []);

    return { users, loading, error };
}

export default useFetchUsers;
