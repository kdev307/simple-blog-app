import { useState } from "react";
import { Link } from "react-router-dom";
import Headings from "../../atoms/headings/Headings";
import Text from "../../atoms/text/Text";
import Buttons from "../../atoms/buttons/Buttons";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { BlogContext } from "../../context/BlogContext";
import Blogform from "../blog-form/Blogform";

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

interface BlogCardProps {
    blog: Blog;
}

function BlogCard({ blog }: BlogCardProps) {
    const { user } = useContext(AuthContext);
    const { editBlog, deleteBlog } = useContext(BlogContext);
    const [isEditing, setIsEditing] = useState<boolean>(false);

    const handleEdit = () => {
        console.log("Editing Blog");
        alert("Editing Blog");
        setIsEditing(true);
    };

    const handleDelete = () => {
        deleteBlog(blog.id);
        alert("Blog Deleted");
    };
    return (
        <div className="flex flex-col gap-8 border-2 p-12 rounded-lg border-[#8b6f4e] w-full">
            <div className="flex flex-col items-start justify-start gap-4">
                <Link to={`/blog/${blog.id}`}>
                    <Headings
                        type="h3"
                        content={blog.title}
                        classname="text-3xl font-extrabold"
                    />
                </Link>
                {user.id === blog.userId && (
                    <div className="self-end flex items-center justify-center gap-8">
                        <Buttons content="Edit" onClick={handleEdit} />
                        <Buttons content="Delete" onClick={handleDelete} />
                    </div>
                )}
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
            {isEditing && (
                <Blogform
                    toggleBlogForm={() => setIsEditing(false)}
                    editingBlog={blog}
                />
            )}
        </div>
    );
}

export default BlogCard;
