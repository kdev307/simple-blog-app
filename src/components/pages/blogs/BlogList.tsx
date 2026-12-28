import Buttons from "../../atoms/buttons/Buttons";
import { useState } from "react";
import Blogform from "../../organisms/blog-form/Blogform";
import BlogCard from "../../organisms/blog-card/BlogCard";
import Headings from "../../atoms/headings/Headings";
import { Blog } from "../../../types";
import useFetchBlogs from "../../../hooks/useFetchBlogs";
import Dropdown from "../../atoms/dropdown/Dropdown";
import Error from "../../atoms/errors/Error";
import ShimmerBlogs from "../../templates/ShimmerBlogs";

const uniqueSorted = (values: string[]) =>
    [...new Set(values)].sort((a, b) => a.localeCompare(b));

function BlogList() {
    const [showBlogForm, setShowBlogForm] = useState<boolean>(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [category, setCategory] = useState("");
    const [tag, setTag] = useState("");
    const [sortBy, setSortBy] = useState("alphabetical");
    const [activeSort, setActiveSort] = useState("alphabetical");
    const [sortOrder, setSortOrder] = useState("ascending");

    const { blogList: blogs, loading, error } = useFetchBlogs();

    const categories = uniqueSorted(blogs.map((blog) => blog.category));
    const tags = uniqueSorted(blogs.flatMap((blog) => blog.tags));

    // Ignore a filter whose last matching blog was edited or deleted
    const activeCategory = categories.includes(category) ? category : "";
    const activeTag = tags.includes(tag) ? tag : "";

    const toggleBlogForm = () => {
        setShowBlogForm(!showBlogForm);
    };

    const sortBlogs = (blogs: Blog[]) => {
        const sortedBlogs = [...blogs];

        if (sortBy === "alphabetical") {
            sortedBlogs.sort((a, b) => {
                const comparison = a.title.localeCompare(b.title);
                return sortOrder === "ascending" ? comparison : -comparison;
            });
        } else if (sortBy === "author") {
            sortedBlogs.sort((a, b) => {
                const comparison = a.author.localeCompare(b.author);
                return sortOrder === "ascending" ? comparison : -comparison;
            });
        } else if (sortBy === "datePublished") {
            sortedBlogs.sort((a, b) => {
                const comparison =
                    new Date(a.datePublished).getTime() -
                    new Date(b.datePublished).getTime();
                return sortOrder === "ascending" ? comparison : -comparison;
            });
        }

        return sortedBlogs;
    };

    const filteredAndSortedBlogs = sortBlogs(
        blogs.filter((blog) => {
            const query = searchQuery.trim().toLowerCase();
            return (
                (blog.title.toLowerCase().includes(query) ||
                    blog.author.toLowerCase().includes(query)) &&
                (!activeCategory || blog.category === activeCategory) &&
                (!activeTag || blog.tags.includes(activeTag))
            );
        }),
    );

    const sortButtons = [
        {
            sortName: "Title -- A to Z",
            methodName: "alphabetical",
            order: "ascending",
        },
        {
            sortName: "Title -- Z to A",
            methodName: "alphabetical",
            order: "descending",
        },
        {
            sortName: "Author -- A to Z",
            methodName: "author",
            order: "ascending",
        },
        {
            sortName: "Author -- Z to A",
            methodName: "author",
            order: "descending",
        },
        {
            sortName: "Date Published -- Old to New",
            methodName: "datePublished",
            order: "ascending",
        },
        {
            sortName: "Date Published -- New to Old",
            methodName: "datePublished",
            order: "descending",
        },
    ];

    return (
        <>
            <Headings
                type="h2"
                content="Blogs"
                classname="font-bold text-5xl m-4 p-4 text-center text-[#333]"
            />

            {loading ? (
                <ShimmerBlogs />
            ) : error ? (
                <Error error={error} />
            ) : (
                <div className="p-12">
                    <div className="flex flex-wrap items-center justify-between gap-6 px-12">
                        <ul className="sort-btns flex flex-wrap items-center gap-4">
                            {sortButtons.map((sortBtn, index) => (
                                <li key={index}>
                                    <button
                                        className={`relative bg-transparent border-none p-2 cursor-pointer text-2xl
                                        ${
                                            activeSort === sortBtn.methodName &&
                                            sortOrder === sortBtn.order
                                                ? "text-[#5b4832] font-semibold"
                                                : ""
                                        } group w-[100%]`}
                                        onClick={() => {
                                            setActiveSort(sortBtn.methodName);
                                            setSortOrder(sortBtn.order);
                                            setSortBy(sortBtn.methodName);
                                        }}
                                    >
                                        {sortBtn.sortName}
                                        <span
                                            className={`absolute left-0 right-0 bottom-[-0.2rem] h-[2px] bg-[#5b4832] 
                                    ${
                                        activeSort === sortBtn.methodName &&
                                        sortOrder === sortBtn.order
                                            ? "scale-x-100"
                                            : "scale-x-0"
                                    } group-hover:scale-x-100
                                    transition-transform duration-300`}
                                        ></span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                        <input
                            type="search"
                            aria-label="Search blogs by title or author"
                            placeholder="Search blogs..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="search-bar w-[30vw] p-2 px-6 text-2xl border-2 border-[#5b4832] text-[#5b4832] bg-[#eee] rounded-lg shadow-md focus:border-[#5b4832] focus:outline-none focus:text-[#5b4832]"
                        />
                    </div>
                    <div className="flex flex-wrap gap-6 px-12 pt-8">
                        <Dropdown
                            label="Category"
                            name="category-filter"
                            placeholder="All categories"
                            value={activeCategory}
                            onChange={(e) => setCategory(e.target.value)}
                            options={categories}
                        />
                        <Dropdown
                            label="Tag"
                            name="tag-filter"
                            placeholder="All tags"
                            value={activeTag}
                            onChange={(e) => setTag(e.target.value)}
                            options={tags}
                        />
                    </div>
                    <div className="p-12 grid grid-cols-3 gap-12">
                        {showBlogForm && (
                            <div className="col-span-3">
                                <Blogform
                                    toggleBlogForm={toggleBlogForm}
                                    // onSubmit={() => {}}
                                />
                            </div>
                        )}

                        {filteredAndSortedBlogs.map((blog: Blog) => (
                            <BlogCard key={blog.id} blog={blog} />
                        ))}

                        {blogs.length > 0 &&
                            filteredAndSortedBlogs.length === 0 && (
                                <p className="col-span-3 text-2xl text-center text-[#333]">
                                    No blogs match your search or filters.
                                </p>
                            )}

                        <div className="flex flex-col items-center justify-center gap-8 border-2 p-12 rounded-lg border-[#8b6f4e]">
                            <Buttons
                                content="Add Blog"
                                onClick={toggleBlogForm}
                            />
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default BlogList;
