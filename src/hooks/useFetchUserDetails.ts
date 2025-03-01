import { useEffect, useState } from "react";
import { User } from "../types";
import { fetchUserDetails } from "../api/getRequests";

function useFetchUserDetails(id: string) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const getUserDetails = async () => {
            try {
                setLoading(true);
                const userDetail = await fetchUserDetails(id);
                setUser(userDetail);
            } catch (error) {
                console.error("Error fetching user details:", error);
                setError("Failed to fetch user details. Please try again.");
            } finally {
                setLoading(false);
            }
        };
        getUserDetails();
    }, [id]);

    return { user, loading, error };
}

export default useFetchUserDetails;
