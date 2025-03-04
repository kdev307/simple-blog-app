import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { User } from "../../../types";
import { fetchUserList } from "../../../api/getRequests";

type userState = {
    loading: boolean;
    userList: User[];
    error: string;
};

const initialState: userState = {
    loading: false,
    userList: [],
    error: "",
};

export const fetchUsers = createAsyncThunk<User[], void>(
    "users/fetchUserList",
    async (_, { rejectWithValue }) => {
        try {
            const response = await fetchUserList();
            return response;
        } catch (error) {
            console.log(error);
            return rejectWithValue("Failed to fetch users");
        }
    }
);

export const userSlice = createSlice({
    name: "usersList",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchUsers.pending, (state, action) => {
            state.loading = true;
            console.log("actions:", action);
        });

        builder.addCase(fetchUsers.fulfilled, (state, action) => {
            state.loading = false;
            state.userList = action.payload;
            console.log("fulfill the request", state.userList);
        });

        builder.addCase(fetchUsers.rejected, (state, action) => {
            console.log(action.error);
            state.loading = false;
            state.error = action.error as string;
        });
    },
});

export default userSlice.reducer;
