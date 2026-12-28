import { render, screen } from "@testing-library/react";
import Home from "./Home";
import useAuth from "../../../hooks/useAuth";
import useFetchUserBlogs from "../../../hooks/useFetchUserBlogs";
import { User } from "../../../types";
import { MemoryRouter } from "react-router-dom";
import { jest, describe, test, beforeEach, expect } from "@jest/globals";

// Mock the hooks
jest.mock("../../../hooks/useAuth", () => ({
    __esModule: true,
    default: jest.fn(),
}));
jest.mock("../../../hooks/useFetchUserBlogs", () => ({
    __esModule: true,
    default: jest.fn(),
}));

const mockUser: User = {
    id: "user1",
    email: "john.doe@example.com",
    password: "password",
    firstName: "John",
    lastName: "Doe",
    username: "johndoe",
    bio: "This is John's bio",
    profilePicture: "https://i.pravatar.cc/1000",
    socialLinks: {
        twitter: "https://twitter.com/johndoe",
        facebook: "https://facebook.com/johndoe",
        instagram: "https://instagram.com/johndoe",
    },
    totalPosts: 10,
    followers: 100,
    following: 50,
    subscriptionPlan: "Basic",
    lastLogin: "2025-03-09T12:00:00Z",
};

describe("Home Component", () => {
    beforeEach(() => {
        (useAuth as jest.Mock).mockReturnValue({ user: mockUser });
        (useFetchUserBlogs as jest.Mock).mockReturnValue({
            blogs: [],
            loading: false,
            error: null,
        });
    });

    test("renders user profile and blogs", () => {
        render(
            <MemoryRouter>
                <Home />
            </MemoryRouter>
        );

        // Check if user data is rendered
        const headingElement = screen.getByText("Hey John");
        expect(headingElement).toBeTruthy();

        // Check if user profile picture is rendered
        const profileImg = screen.getByAltText(
            `${mockUser.firstName} ${mockUser.lastName}`
        );
        expect(profileImg).toBeTruthy();
    });

    test("shows loading state", () => {
        (useFetchUserBlogs as jest.Mock).mockReturnValue({
            blogs: [],
            loading: true,
            error: null,
        });

        render(
            <MemoryRouter>
                <Home />
            </MemoryRouter>
        );

        // Check if the shimmer component (or loading state) is rendered
        expect(screen.getByTestId("shimmer-loading")).toBeTruthy(); // Assuming your shimmer has a test id
    });

    test("shows error state", () => {
        (useFetchUserBlogs as jest.Mock).mockReturnValue({
            blogs: [],
            loading: false,
            error: "Failed to fetch blogs",
        });

        render(
            <MemoryRouter>
                <Home />
            </MemoryRouter>
        );

        // Check if the error message is rendered
        expect(screen.getByText("Failed to fetch blogs")).toBeTruthy();
    });
});
