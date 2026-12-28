import { render, screen } from "@testing-library/react";
import UserList from "./UserList";
import { beforeEach, describe, expect, jest, test } from "@jest/globals";
import useFetchUsers from "../../../hooks/useFetchUsers";
import useAuth from "../../../hooks/useAuth";
import { MemoryRouter } from "react-router-dom";
import { User } from "../../../types";

jest.mock("../../../hooks/useAuth", () => ({
    __esModule: true,
    default: jest.fn(),
}));
jest.mock("../../../hooks/useFetchUsers", () => ({
    __esModule: true,
    default: jest.fn(),
}));

const mockUsers: User[] = [
    {
        id: "abc123",
        email: "ethan.hunt@imf.com",
        password: "Test@1234",
        firstName: "Ethan",
        lastName: "Hunt",
        username: "ethan.hunt",
        bio: "This is Ethan's bio",
        profilePicture: "https://i.pravatar.cc/1000",
        socialLinks: {
            twitter: "https://twitter.com/ethanhunt",
            facebook: "https://facebook.com/ethanhunt",
            instagram: "https://instagram.com/ethanhunt",
        },
        totalPosts: 100,
        followers: 100,
        following: 50,
        subscriptionPlan: "Basic",
        lastLogin: "2025-03-09T12:00:00Z",
    },
    {
        id: "bcd245",
        email: "ilsa.faust@mi6.com",
        password: "Test@1234",
        firstName: "Ilsa",
        lastName: "Faust",
        username: "ilsa.faust",
        bio: "This is Ilsa's bio",
        profilePicture: "https://i.pravatar.cc/1000",
        socialLinks: {
            twitter: "https://twitter.com/ilsafaust",
            facebook: "https://facebook.com/ilsafaust",
            instagram: "https://instagram.com/ilsafaust",
        },
        totalPosts: 60,
        followers: 100,
        following: 50,
        subscriptionPlan: "Basic",
        lastLogin: "2025-03-09T12:00:00Z",
    },
];

describe("User List", () => {
    beforeEach(() => {
        (useAuth as jest.Mock).mockReturnValue({ user: { id: "me" } });
        (useFetchUsers as jest.Mock).mockReturnValue({
            userList: mockUsers,
            loading: false,
            error: null,
        });
    });

    test("renders heading", () => {
        render(<UserList />, { wrapper: MemoryRouter });
        expect(
            screen.getByRole("heading", { name: "Fellow Bloggers" })
        ).toMatchObject({ textContent: "Fellow Bloggers" });
    });

    test("renders a list of bloggers", async () => {
        render(<UserList />, { wrapper: MemoryRouter });
        const users = await screen.findAllByRole("heading", { level: 3 });
        expect(users).toHaveLength(mockUsers.length);
    });
});
