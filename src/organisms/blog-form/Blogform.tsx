import { useNavigate } from "react-router-dom";
import Inputs from "../../atoms/input/Inputs";
import Labels from "../../atoms/label/Labels";
import TextArea from "../../atoms/textarea/TextArea";
import { useState } from "react";
import axios from "axios";
import Buttons from "../../atoms/buttons/Buttons";

interface Blog {
    id: string;
    title: string;
    content: string;
    tags: string[];
    audthorId: string;
    author: string;
    datePosted: string;
}

interface BlogFormProps {
    toggleBlogForm: () => void;
    onSubmit: (blog: Blog) => void;
    editingBlog?: Blog | null;
}

function Blogform({ toggleBlogForm, onSubmit, editingBlog }: BlogFormProps) {
    const [title, setTitle] = useState<string>("");
    const [content, setContent] = useState<string>("");
    // const [tags, setTags] = useState<string[]>([]);
    const currentDate = new Date().toLocaleDateString();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        // const blogData = {
        //     title,
        //     content,
        //     // tags,
        //     // authorId: ,
        //     // author,
        //     datePosted: currentDate,
        // };
        const blogData = {
            userId: "d22a",
            title,
            author: "Test User",
            datePublished: currentDate,
            category: "Dummy",
            content,
            tags: ["Dummy 1", "Dummy 2", "Dummy 3", "Dummy 4"],
            comments: [],
            likes: 0,
        };

        try {
            await axios.post("http://localhost:5000/blogs", blogData);
            alert("Blog added successfully!");
            navigate("/blogs"); // Redirect to the blog list or home page
        } catch (error) {
            console.error("Error while adding blog:", error);
            alert("Failed to add blog. Please try again.");
        }

        setTitle("");
        setContent("");
        // setTags([]);
    };

    return (
        <>
            <form action="" onSubmit={handleSubmit}>
                <Buttons content="Close Blog Form" onClick={toggleBlogForm} />
                <div>
                    <Labels text="Blog Title" htmlFor="title" />
                    <Inputs
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter blog title"
                    />
                </div>

                <div>
                    <Labels text="Blog Content" htmlFor="content" />
                    <TextArea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Enter blog content"
                    />
                </div>

                {/* <div>
                <Labels text="Tags" htmlFor="tags" />
                <TagsInput tags={tags} setTags={setTags} />
                </div> */}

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
                    content="Add Blog"
                    // type="submit"
                    // onClick={handleSubmit}
                />
            </form>
        </>
    );
}

export default Blogform;
