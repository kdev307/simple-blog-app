import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, jest, test } from "@jest/globals";
import BlogList from "./BlogList";
import useFetchBlogs from "../../../hooks/useFetchBlogs";
import { Blog } from "../../../types";

jest.mock("../../../hooks/useFetchBlogs", () => ({
    __esModule: true,
    default: jest.fn(),
}));
jest.mock("../../organisms/blog-form/Blogform", () => ({
    __esModule: true,
    default: () => null,
}));
jest.mock("../../organisms/blog-card/BlogCard", () => ({
    __esModule: true,
    default: ({ blog }: { blog: Blog }) => <h3>{blog.title}</h3>,
}));

const makeBlog = (
    title: string,
    author: string,
    date: string,
    category: string,
    tags: string[],
): Blog => ({
    id: title,
    userId: "user1",
    title,
    author,
    datePublished: date,
    category,
    content: "content",
    tags,
    comments: [],
    likes: 0,
});

const titles = () =>
    screen.queryAllByRole("heading", { level: 3 }).map((h) => h.textContent);

const search = (value: string) =>
    fireEvent.change(screen.getByPlaceholderText("Search blogs..."), {
        target: { value },
    });

const choose = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } });

describe("BlogList search, sort and filter", () => {
    beforeEach(() => {
        (useFetchBlogs as jest.Mock).mockReturnValue({
            blogList: [
                makeBlog("Banana", "Zoe", "2025-01-01T00:00:00Z", "Food", [
                    "yellow",
                ]),
                makeBlog("Cherry", "Adam", "2025-03-01T00:00:00Z", "Travel", [
                    "red",
                ]),
                makeBlog("Apple", "Mia", "2025-02-01T00:00:00Z", "Food", [
                    "red",
                ]),
            ],
            loading: false,
            error: "",
        });
        render(<BlogList />);
    });

    test("sorts by title by default", () => {
        expect(titles()).toEqual(["Apple", "Banana", "Cherry"]);
    });

    test.each([
        ["Title -- Z to A", ["Cherry", "Banana", "Apple"]],
        ["Author -- A to Z", ["Cherry", "Apple", "Banana"]],
        ["Author -- Z to A", ["Banana", "Apple", "Cherry"]],
        ["Date Published -- Old to New", ["Banana", "Apple", "Cherry"]],
        ["Date Published -- New to Old", ["Cherry", "Apple", "Banana"]],
    ])("sorts by %s", (name, expected) => {
        fireEvent.click(screen.getByRole("button", { name }));
        expect(titles()).toEqual(expected);
    });

    test("searches by title or author, ignoring case and outer spaces", () => {
        search(" BAN ");
        expect(titles()).toEqual(["Banana"]);
        search("adam");
        expect(titles()).toEqual(["Cherry"]);
    });

    test("filters by category and tag together", () => {
        choose("Category", "Food");
        expect(titles()).toEqual(["Apple", "Banana"]);
        choose("Tag", "red");
        expect(titles()).toEqual(["Apple"]);
        choose("Category", "");
        expect(titles()).toEqual(["Apple", "Cherry"]);
    });

    test("combines filters with search", () => {
        choose("Tag", "red");
        search("cherry");
        expect(titles()).toEqual(["Cherry"]);
    });

    test("shows a message when nothing matches", () => {
        search("nothing");
        expect(titles()).toEqual([]);
        expect(
            screen.getByText("No blogs match your search or filters."),
        ).toBeTruthy();
    });
});
