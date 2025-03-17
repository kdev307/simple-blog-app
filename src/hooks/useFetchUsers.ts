import { useEffect } from "react";
// import { User } from "../types";
// import { fetchUserList } from "../api/getRequests";
import { fetchUsers } from "../redux/features/users/userSlice";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../redux/app/store";

function useFetchUsers() {
    // Context API implementation

    // const [users, setUsers] = useState<User[]>([]);
    // const [loading, setLoading] = useState<boolean>(false);
    // const [error, setError] = useState<string | null>(null);

    // useEffect(() => {
    //     const getUsers = async () => {
    //         try {
    //             setLoading(true);
    //             const users = await fetchUserList();
    //             setUsers(users);
    //         } catch (error) {
    //             console.error("Error fetching users:", error);
    //             setError("Failed to fetch users. Please try again.");
    //         } finally {
    //             setLoading(false);
    //         }
    //     };
    //     getUsers();
    // }, []);
    const dispatch = useDispatch<AppDispatch>();
    // const { user } = useAuth();
    const { loading, userList, error } = useSelector(
        (state: RootState) => state.usersList
    );

    useEffect(() => {
        dispatch(fetchUsers());
    }, [dispatch]);

    return { userList, loading, error };
}

export default useFetchUsers;
