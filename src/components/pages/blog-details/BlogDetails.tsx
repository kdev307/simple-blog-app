import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Headings from "../../atoms/headings/Headings";
import Text from "../../atoms/text/Text";
import Buttons from "../../atoms/buttons/Buttons";
import Blogform from "../../organisms/blog-form/Blogform";
import useBlogCRUD from "../../../hooks/useBlogCRUD";
import { routes } from "../../../constants/routes";
import useAuth from "../../../hooks/useAuth";
import useFetchBlogDetails from "../../../hooks/useFetchBlogDetails";
import Error from "../../atoms/errors/Error";
import ShimmerBlogDetails from "../../templates/ShimmerBlogDetails";

function BlogDetails() {
    const { id } = useParams<{ id: string }>();
    const { blog, loading, error } = useFetchBlogDetails(id || "");

    const { user } = useAuth();
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const { handleDelete } = useBlogCRUD({
        toggleBlogForm: () => {},
        editingBlog: null,
    });

    const handleDeleteClick = async () => {
        if (await handleDelete(id || "")) {
            navigate(routes.blogs);
        }
    };

    if (loading) {
        return <ShimmerBlogDetails />;
    }

    if (error) {
        return <Error error={error} />;
    }

    if (!blog) {
        return <Error error="Blog not found" />;
    }

    return (
        <div className="px-12 py-8">
            <div className="flex items-center justify-between gap-8 mb-10">
                <Link to="/blogs">
                    <Buttons content="Go Back" />
                </Link>
                {user && user.id === blog.userId && (
                    <div className="self-end flex items-center justify-center gap-8">
                        <Buttons
                            content="Edit"
                            onClick={() => setIsEditing(true)}
                        />
                        <Buttons
                            content="Delete"
                            onClick={handleDeleteClick}
                        />
                    </div>
                )}
            </div>
            <Headings
                type="h2"
                content={blog.title}
                classname="text-5xl font-bold text-[#333] underline p-4"
            />
            <div className="flex items-center justify-start gap-40 p-4">
                <Headings
                    type="h4"
                    content={blog.author}
                    classname="text-3xl text-[#333] font-semibold text-right"
                />
                <Text
                    type="pre"
                    content={new Date(blog.datePublished).toLocaleDateString()}
                />
            </div>
            <div className="flex flex-wrap gap-5 mt-8">
                {blog.tags.map((tag, idx) => (
                    <span
                        key={idx}
                        className="text-xl font-medium text-[#8b6f4e] border px-2 py-1 rounded-lg"
                    >
                        {tag}
                    </span>
                ))}
            </div>

            <Text
                type="para"
                content={blog.content}
                className="py-10 w-[85%]"
            />

            <div className="border-t border-gray-300 mt-10 py-8">
                <Headings
                    type="h3"
                    content="Comments"
                    classname="text-3xl font-semibold text-[#333] my-4"
                />
                {blog.comments.map((comment, idx) => (
                    <div
                        key={idx}
                        className="border-b border-gray-300 mb-4 pb-4"
                    >
                        <div>
                            <Headings
                                type="h4"
                                content={comment.username}
                                classname="text-2xl font-bold text-[#333]"
                            />
                            <Text
                                type="pre"
                                content={new Date(
                                    comment.date
                                ).toLocaleDateString()}
                                className="text-gray-500"
                            />
                        </div>
                        <Text
                            type="para"
                            content={comment.comment}
                            className="mt-2 text-xl"
                        />
                    </div>
                ))}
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

export default BlogDetails;
