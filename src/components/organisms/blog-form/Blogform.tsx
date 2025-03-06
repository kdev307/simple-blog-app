import Inputs from "../../atoms/input/Inputs";
import Labels from "../../atoms/label/Labels";
import TextArea from "../../atoms/textarea/TextArea";
import Buttons from "../../atoms/buttons/Buttons";
import TagInput from "../../molecules/tag-input/TagInput";
import Headings from "../../atoms/headings/Headings";
import { Blog } from "../../../types";
import useBlogSubmit from "../../../hooks/useBlogCRUD";

interface BlogFormProps {
    toggleBlogForm: () => void;
    editingBlog?: Blog | null;
}

function Blogform({ toggleBlogForm, editingBlog }: BlogFormProps) {
    const { formData, handleChange, handleSubmit, blogTitleRef, setTags } =
        useBlogSubmit({
            toggleBlogForm,
            editingBlog,
        });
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
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            ref={blogTitleRef}
                            placeholder="Enter blog title"
                            className=""
                        />
                    </div>
                    <div>
                        <Labels text="Blog Category" htmlFor="category" />
                        <Inputs
                            type="text"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            placeholder="Enter blog category"
                            className=""
                        />
                    </div>

                    <div>
                        <Labels text="Tags" htmlFor="tags" />
                        <TagInput tags={formData.tags} setTags={setTags} />
                    </div>

                    <div>
                        <Labels text="Blog Content" htmlFor="content" />
                        <TextArea
                            name="content"
                            value={formData.content}
                            onChange={handleChange}
                            placeholder="Enter blog content"
                            className="h-[24rem]"
                        />
                    </div>

                    <Buttons
                        content={editingBlog ? "Update Blog" : "Add Blog"}
                    />
                </form>
            </div>
        </div>
    );
}

export default Blogform;
