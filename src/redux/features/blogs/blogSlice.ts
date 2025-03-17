import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { Blog, NewBlog } from "../../../types";
import {
    fetchBlogsList,
    createBlog,
    updateBlog,
    removeBlog,
} from "../../../api/blogAPI";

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
            return rejectWithValue("Failed to fetch blogs");
        }
    }
);

export const addBlog = createAsyncThunk<Blog, NewBlog>(
    "blogs/addBlog",
    async (blog, { rejectWithValue }) => {
        try {
            const response = await createBlog(blog);
            return response;
        } catch (error) {
            console.log(error);
            return rejectWithValue("Failed to add blog");
        }
    }
);

export const editBlog = createAsyncThunk<Blog, { id: string; blog: Blog }>(
    "blogs/editBlog",
    async ({ id, blog }, { rejectWithValue }) => {
        try {
            const response = await updateBlog(id, blog);
            return response;
        } catch (error) {
            console.log(error);
            return rejectWithValue("Failed to edit blog");
        }
    }
);

export const deleteBlog = createAsyncThunk<string, string>(
    "blogs/deleteBlog",
    async (id, { rejectWithValue }) => {
        try {
            await removeBlog(id);
            return id;
        } catch (error) {
            console.log(error);
            return rejectWithValue("Failed to delete blog");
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

        builder.addCase(addBlog.fulfilled, (state, action) => {
            state.blogList.push(action.payload);
        });

        builder.addCase(editBlog.fulfilled, (state, action) => {
            const index = state.blogList.findIndex(
                (blog) => blog.id === action.payload.id
            );
            if (index !== -1) {
                state.blogList[index] = action.payload;
            }
        });

        builder.addCase(deleteBlog.fulfilled, (state, action) => {
            state.blogList = state.blogList.filter(
                (blog) => blog.id !== action.payload
            );
        });
    },
});

export default blogSlice.reducer;
