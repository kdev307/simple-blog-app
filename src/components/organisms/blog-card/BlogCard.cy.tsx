import BlogCard from "./BlogCard";
import { MemoryRouter } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext";
import { Provider } from "react-redux";
import { store } from "../../../redux/app/store";
import { Blog, User } from "../../../types";

const mockUser: User = {
    id: "user1",
    firstName: "Mock",
    lastName: "User",
    username: "mockuser",
    bio: "Mock User Bio",
    profilePicture: "https://i.pravatar.cc/1000/u=433867",
    email: "mockuser@example.com",
    password: "mockpassword",
    socialLinks: {
        twitter: "https://twitter.com/",
        facebook: "https://facebook.com/",
        instagram: "https://instagram.com/",
    },
    totalPosts: 1,
    followers: 50,
    following: 3,
    subscriptionPlan: "Basic",
    lastLogin: "2025-03-12T08:05:00Z",
};

const mockBlog: Blog = {
    id: "abc123",
    title: "Mock Blog",
    category: "Testing",
    userId: "user1",
    tags: ["test", "demo", "check", "cypress", "component"],
    content: "This is a dummy/mock blog used for the Cypress component testing",
    datePublished: "11/03/2025",
    author: mockUser.firstName + " " + mockUser.lastName,
    likes: 20,
    comments: [],
};

describe("<BlogCard />", () => {
    it("renders", () => {
        // see: https://on.cypress.io/mounting-react
        cy.mount(
            <Provider store={store}>
                <AuthContext.Provider
                    value={{
                        user: mockUser,
                        loading: false,
                        login: async () => {},
                        loginWithGoogle: async () => {},
                        logout: async () => {},
                        refreshUser: async () => mockUser,
                    }}
                >
                    <MemoryRouter>
                        <BlogCard blog={mockBlog} />
                    </MemoryRouter>
                </AuthContext.Provider>
            </Provider>,
        );
        cy.contains("h3", mockBlog.title);
        cy.contains("button", "Edit");
        cy.contains("button", "Delete");
    });
});
