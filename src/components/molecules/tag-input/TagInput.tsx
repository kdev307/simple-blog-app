import { useState } from "react";
import Inputs from "../../atoms/input/Inputs";

interface TagInputProps {
    tags: string[];
    setTags: React.Dispatch<React.SetStateAction<string[]>>;
}

function TagInput({ tags, setTags }: TagInputProps) {
    const [tag, setTag] = useState<string>("");

    const handleTagChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTag(e.target.value);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if ((e.key === " " || e.key === "Enter") && tag.trim() !== "") {
            const newTag = tag.trim();
            if (!tags.includes(newTag)) {
                setTags([...tags, newTag]);
            }
            setTag("");
        }
    };

    const handleTagRemove = (tagToRemove: string) => {
        setTags(tags.filter((tag) => tag !== tagToRemove));
    };

    return (
        <div className="flex flex-col space-y-3">
            <Inputs
                type="text"
                name="tags"
                placeholder="Press Enter to add a tag"
                value={tag}
                onChange={handleTagChange}
                onKeyDown={handleKeyPress}
                className="p-3 text-lg border border-gray-300 rounded-md"
                required={false}
            />

            <div className="flex flex-wrap gap-2 mt-2">
                {tags.map((tag, index) => (
                    <span
                        key={index}
                        className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-xl flex items-center justify-center gap-4"
                    >
                        <span>{tag}</span>
                        <button
                            type="button"
                            onClick={() => handleTagRemove(tag)}
                            className="text-red-500 hover:text-red-700 text-xl font-extrabold"
                        >
                            &times;
                        </button>
                    </span>
                ))}
            </div>
        </div>
    );
}

export default TagInput;
