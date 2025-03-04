import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../features/users/userSlice";
import blogReducer from "../features/blogs/blogSlice";

export const store = configureStore({
    reducer: {
        usersList: userReducer,
        blogsList: blogReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
