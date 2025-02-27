import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import Inputs from "../../atoms/input/Inputs";
import Labels from "../../atoms/label/Labels";
import TextArea from "../../atoms/textarea/TextArea";
import { useState } from "react";
import Buttons from "../../atoms/buttons/Buttons";
import TagInput from "../../molecules/tag-input/TagInput";
import Headings from "../../atoms/headings/Headings";
import { BlogContext } from "../../context/BlogContext";

interface Blog {
    id: string;
    title: string;
    content: string;
    tags: string[];
    category: string;
    userId: string;
    author: string;
    datePublished: string;
}

interface BlogFormProps {
    toggleBlogForm: () => void;
    // onSubmit: (blog: Blog) => void;
    editingBlog?: Blog | null;
}

function Blogform({ toggleBlogForm, editingBlog }: BlogFormProps) {
    const { user } = useContext(AuthContext);
    const { addBlog, editBlog } = useContext(BlogContext);
    const [title, setTitle] = useState<string>(editingBlog?.title || "");
    const [content, setContent] = useState<string>(editingBlog?.content || "");
    const [category, setCategory] = useState<string>(
        editingBlog?.category || ""
    );
    const [tags, setTags] = useState<string[]>(editingBlog?.tags || []);
    const currentDate = new Date().toISOString();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const blogData = {
            userId: user.id,
            title,
            author: user.firstName + " " + user.lastName,
            datePublished: currentDate,
            category,
            content,
            tags,
            comments: [],
            likes: 0,
        };

        if (editingBlog) {
            try {
                await editBlog(editingBlog.id, blogData);
                alert("Blog updated successfully!");
                navigate("/blogs");
            } catch (error) {
                console.error("Error while updating blog:", error);
                alert("Failed to update blog. Please try again.");
            }
        } else {
            try {
                // await axios.post("http://localhost:5000/blogs", blogData);
                await addBlog(blogData);
                alert("Blog added successfully!");
                navigate("/blogs");
            } catch (error) {
                console.error("Error while adding blog:", error);
                alert("Failed to add blog. Please try again.");
            }
        }

        setTitle("");
        setContent("");
        setCategory("");
        setTags([]);
        toggleBlogForm();
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-opacity-50 backdrop-blur-sm"
            onClick={toggleBlogForm}
        >
            <div
                className="relative w-[100rem] bg-white rounded-lg py-20 px-12 border-2 border-[#333]"
                onClick={(e) => e.stopPropagation()}
            >
                <Buttons
                    content="Close Blog Form"
                    onClick={toggleBlogForm}
                    className="absolute top-4 right-0"
                />
                <Headings
                    type="h2"
                    content={editingBlog ? "Edit your blog" : "Add new blog"}
                    classname="font-bold text-5xl m-4 p-4 text-center text-[#333]"
                />
                <form action="" onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <Labels text="Blog Title" htmlFor="title" />
                        <Inputs
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Enter blog title"
                            className=""
                        />
                    </div>
                    <div>
                        <Labels text="Blog Category" htmlFor="category" />
                        <Inputs
                            type="text"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            placeholder="Enter blog category"
                            className=""
                        />
                    </div>

                    <div>
                        <Labels text="Tags" htmlFor="tags" />
                        <TagInput tags={tags} setTags={setTags} />
                    </div>

                    <div>
                        <Labels text="Blog Content" htmlFor="content" />
                        <TextArea
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            placeholder="Enter blog content"
                            className="h-[24rem]"
                        />
                    </div>

                    {/* <div>
                <Labels text="Date Posted" htmlFor="datePosted" />
                <Inputs
                    type="text"
                    value={currentDate}
                    onChange={() => {}}
                    // disabled
                    />
                    </div> */}
                    <Buttons
                        // value="Register"
                        content={editingBlog ? "Update Blog" : "Add Blog"}
                        // type="submit"
                        // onClick={handleSubmit}
                    />
                </form>
            </div>
        </div>
    );
}

export default Blogform;
