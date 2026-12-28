import { render, screen, fireEvent } from "@testing-library/react";
import Blogform from "./Blogform";
import { Blog } from "../../../types";
import useBlogSubmit from "../../../hooks/useBlogCRUD";
import { expect, jest, describe, test, beforeEach } from "@jest/globals";

// Mock the hook
jest.mock("../../../hooks/useBlogCRUD", () => ({
    __esModule: true,
    default: jest.fn(),
}));

const mockBlog: Blog = {
    id: "blog1",
    userId: "user1",
    title: "Test Blog",
    content: "This is a test blog content",
    author: "John Doe",
    datePublished: "2025-03-09T00:00:00Z",
    category: "Test",
    tags: ["test"],
    comments: [],
    likes: 0,
};

describe("Blogform Component", () => {
    beforeEach(() => {
        (useBlogSubmit as jest.Mock).mockReturnValue({
            formData: mockBlog,
            handleChange: jest.fn(),
            handleSubmit: jest.fn(),
            setTags: jest.fn(),
            blogTitleRef: { current: null },
        });
    });

    test("renders blog form with initial data", () => {
        render(<Blogform toggleBlogForm={() => {}} editingBlog={mockBlog} />);
        const titleInput = screen.getByDisplayValue("Test Blog");
        const contentInput = screen.getByDisplayValue(
            /This is a test blog content/i
        );
        expect(titleInput).toBeTruthy();
        expect(contentInput).toBeTruthy();
    });

    test("handles form submission", () => {
        const { handleSubmit } = useBlogSubmit({
            toggleBlogForm: () => {},
            editingBlog: null,
        });
        render(<Blogform toggleBlogForm={() => {}} editingBlog={mockBlog} />);
        const submitButton = screen.getByText(/Update Blog/i);
        fireEvent.click(submitButton);
        expect(handleSubmit).toHaveBeenCalled();
    });

    test("handles tag input", () => {
        const { setTags } = useBlogSubmit({
            toggleBlogForm: () => {},
            editingBlog: null,
        });
        render(<Blogform toggleBlogForm={() => {}} editingBlog={mockBlog} />);
        const tagInput = screen.getByPlaceholderText(
            /Press Enter to add a tag/i
        );
        fireEvent.change(tagInput, { target: { value: "new tag" } });
        fireEvent.keyDown(tagInput, { key: "Enter" });
        expect(setTags).toHaveBeenCalledWith(
            expect.arrayContaining(["new tag"])
        );
    });
});
