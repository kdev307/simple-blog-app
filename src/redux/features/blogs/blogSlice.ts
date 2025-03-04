import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { Blog } from "../../../types";
import { fetchBlogsList } from "../../../api/getRequests";

type BlogState = {
    loading: boolean;
    blogList: Blog[];
    error: string;
};

const initialState: BlogState = {
    loading: false,
    blogList: [],
    error: "",
};

export const fetchBlogs = createAsyncThunk<Blog[], void>(
    "blogs/fetchBlogList",
    async (_, { rejectWithValue }) => {
        try {
            const response = await fetchBlogsList();
            return response;
        } catch (error) {
            console.log(error);
            return rejectWithValue("Failed to fetch users");
        }
    }
);

export const blogSlice = createSlice({
    name: "blogsList",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchBlogs.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(fetchBlogs.fulfilled, (state, action) => {
            state.loading = false;
            state.blogList = action.payload;
            state.error = "";
        });
        builder.addCase(fetchBlogs.rejected, (state, action) => {
            state.loading = false;
            state.blogList = [];
            state.error = action.payload as string;
        });
    },
});

export default blogSlice.reducer;
