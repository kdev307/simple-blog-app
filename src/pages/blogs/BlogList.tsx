import { Link } from "react-router-dom";
import Headings from "../../atoms/headings/Headings";
import Text from "../../atoms/text/Text";
import dummyBlogData from "../../blogs.json";

interface Blog {
    id: number;
    title: string;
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
    return (
        <div className="p-12 grid grid-cols-3 gap-12">
            {dummyBlogData.map((blog: Blog, index: number) => (
                <BlogCard key={index} blog={blog} />
            ))}
        </div>
    );
}

interface BlogCardProps {
    blog: Blog;
}

function BlogCard({ blog }: BlogCardProps) {
    return (
        <div className="flex flex-col gap-8 border-2 p-12 rounded-lg border-[#8b6f4e]">
            <div className="flex flex-col items-start justify-start gap-4">
                <Link to={`/blog/${blog.id}`}>
                    <Headings
                        type="h3"
                        content={blog.title}
                        classname="text-3xl font-extrabold"
                    />
                </Link>
                <div className="flex flex-wrap gap-4">
                    {blog.tags.map((tag, idx) => (
                        <span
                            key={idx}
                            className="text-lg font-medium text-[#8b6f4e] border px-2 py-1 rounded-lg"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
                <div className="flex items-start justify-center gap-8">
                    <Text type="pre" content={`Author: ${blog.author}`} />
                    <Text type="pre" content={`Category: ${blog.category}`} />
                </div>
            </div>

            <Text
                type="para"
                content={blog.content.substring(0, 150) + "..."}
            />

            <div className="flex justify-between items-center">
                <Text type="pre" content={`Likes: ${blog.likes}`} />
                <Text
                    type="pre"
                    content={`Comments: ${blog.comments.length}`}
                />
                <Text
                    type="pre"
                    content={`Published on: ${new Date(blog.datePublished).toLocaleDateString()}`}
                />
            </div>
        </div>
    );
}

export default BlogList;
