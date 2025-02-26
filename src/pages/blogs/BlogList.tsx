// import dummyBlogData from "../../blogs.json";
// import data from "../../database/db.json";
import Buttons from "../../atoms/buttons/Buttons";
import { useContext, useEffect, useState } from "react";
import Blogform from "../../organisms/blog-form/Blogform";
import BlogCard from "../../organisms/blog-card/BlogCard";
import Headings from "../../atoms/headings/Headings";
import { BlogContext } from "../../context/BlogContext";

interface Blog {
    id: string;
    title: string;
    userId: string;
    author: string;
    datePublished: string;
    category: string;
    content: string;
    tags: string[];
    comments: {
        username: string;
        comment: string;
        date: string;
    }[];
    likes: number;
}

function BlogList() {
    const [showBlogForm, setShowBlogForm] = useState<boolean>(false);

    const { blogs, fetchBlogs } = useContext(BlogContext);

    useEffect(() => {
        fetchBlogs();
    }, [fetchBlogs]);

    const toggleBlogForm = () => {
        setShowBlogForm(!showBlogForm);
    };
    return (
        <>
            <Headings
                type="h2"
                content="Blogs"
                classname="font-bold text-5xl m-4 p-4 text-center text-[#333]"
            />
            <div className="p-12 grid grid-cols-3 gap-12">
                {showBlogForm && (
                    <div className="col-span-3">
                        <Blogform
                            toggleBlogForm={toggleBlogForm}
                            // onSubmit={() => {}}
                        />
                    </div>
                )}

                {blogs.map((blog: Blog) => (
                    <BlogCard key={blog.id} blog={blog} />
                ))}
                <div className="flex flex-col items-center justify-center gap-8 border-2 p-12 rounded-lg border-[#8b6f4e]">
                    <Buttons content="Add Blog" onClick={toggleBlogForm} />
                </div>
            </div>
        </>
    );
}

export default BlogList;
