// import dummyBlogData from "../../blogs.json";
import data from "../../database/db.json";
import Buttons from "../../atoms/buttons/Buttons";
import { useState } from "react";
import Blogform from "../../organisms/blog-form/Blogform";
import BlogCard from "../../organisms/blog-card/BlogCard";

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

    const toggleBlogForm = () => {
        setShowBlogForm(!showBlogForm);
    };
    console.log("data: ", data.blogs);
    return (
        <div className="p-12 grid grid-cols-3 gap-12">
            {showBlogForm && (
                <div className="col-span-3">
                    <Blogform
                        toggleBlogForm={toggleBlogForm}
                        // onSubmit={() => {}}
                    />
                </div>
            )}

            {data.blogs.map((blog: Blog) => (
                <BlogCard key={blog.id} blog={blog} />
            ))}
            <div className="flex flex-col items-center justify-center gap-8 border-2 p-12 rounded-lg border-[#8b6f4e]">
                <Buttons content="Add Blog" onClick={toggleBlogForm} />
            </div>
        </div>
    );
}

export default BlogList;
