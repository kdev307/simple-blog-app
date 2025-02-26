import { useContext, useEffect, useState } from "react";
import Headings from "../../atoms/headings/Headings";
import { AuthContext } from "../../context/AuthContext";
import axios from "axios";
import Text from "../../atoms/text/Text";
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

function Home() {
    const { isLoggedIn, user } = useContext(AuthContext);
    const [blogs, setBlogs] = useState<Blog[]>([]);
    const [error, setError] = useState<string>("");

    useEffect(() => {
        if (isLoggedIn && user?.id) {
            const fetchBlogs = async () => {
                try {
                    console.log("Making API request...");
                    const response = await axios.get(
                        `http://localhost:5000/blogs?userId=${user.id}`
                    );
                    setBlogs(response.data);
                    // console.log("Response: ", response.data);
                    console.log("API Response: ", response.data);
                } catch (error) {
                    setError("Error fetching blogs. Please try again later.");
                    console.error("Error fetching blogs:", error);
                }
            };

            fetchBlogs();
        }
    }, [isLoggedIn, user?.id]);

    // console.log("Blog Data: ", blogs);

    // useEffect(() => {
    //     console.log("Updated Blog Data: ", blogs);
    // }, [blogs]);

    if (!isLoggedIn) {
        return <div>Please log in to see your profile and blogs.</div>;
    }

    return (
        // <Headings type="h1" content="Hello World" classname="" />
        <div className="p-10 flex items-center justify-center">
            <div className="px-12 py-8 w-full">
                <Headings
                    type="h3"
                    content={`Hey ${user.firstName}`}
                    classname="text-3xl font-bold text-[#333]"
                />
                <div className="flex items-center justify-start gap-12 p-4">
                    <img
                        src={user.profilePicture}
                        alt={`${user.firstName} ${user.lastName}`}
                        className="w-80 rounded-full"
                    />
                    <div className="flex flex-col items-start justify-start gap-4">
                        <Headings
                            type="h2"
                            content={`${user.firstName} ${user.lastName}`}
                            classname="text-5xl font-bold text-[#333]"
                        />
                        <Text
                            type="pre"
                            content={`Username: ${user.username}`}
                            className="text-2xl"
                        />
                        <Text
                            type="pre"
                            content={`Age: ${user.age}`}
                            className="text-2xl"
                        />
                        <Text
                            type="pre"
                            content={`Gender: ${user.gender}`}
                            className="text-2xl"
                        />
                    </div>
                </div>

                <div className="py-4">
                    <Headings
                        type="h3"
                        content="Bio"
                        classname="text-3xl font-semibold text-[#333]"
                    />
                    <Text type="para" content={user.bio} />
                </div>

                <div className="py-4">
                    <Headings
                        type="h3"
                        content="Social Links"
                        classname="text-3xl font-semibold text-[#333]"
                    />
                    <div className="flex gap-6 mt-4 text-xl font-semibold">
                        <a
                            href={user.socialLinks.twitter}
                            target="_blank"
                            className="text-blue-500"
                        >
                            Twitter
                        </a>
                        <a
                            href={user.socialLinks.facebook}
                            target="_blank"
                            className="text-blue-700"
                        >
                            Facebook
                        </a>
                        <a
                            href={user.socialLinks.instagram}
                            target="_blank"
                            className="text-pink-500"
                        >
                            Instagram
                        </a>
                    </div>
                </div>

                <div className="py-4">
                    <Headings
                        type="h3"
                        content="Stats"
                        classname="text-3xl font-semibold text-[#333]"
                    />
                    <div className="flex gap-12">
                        <Text
                            type="pre"
                            content={`Total Posts: ${user.totalPosts}`}
                            className="text-2xl"
                        />
                        <Text
                            type="pre"
                            content={`Followers: ${user.followers}`}
                            className="text-2xl"
                        />
                        <Text
                            type="pre"
                            content={`Following: ${user.following}`}
                            className="text-2xl"
                        />
                        <Text
                            type="pre"
                            content={`Subscription Plan: ${user.subscriptionPlan}`}
                            className="text-2xl"
                        />
                    </div>
                </div>

                <div className="py-4">
                    <Headings
                        type="h3"
                        content="Last Login"
                        classname="text-3xl font-semibold text-[#333]"
                    />
                    <Text
                        type="pre"
                        content={`Last login: ${new Date(user.lastLogin).toLocaleDateString()} at ${new Date(user.lastLogin).toLocaleTimeString()}`}
                        className="text-2xl"
                    />
                </div>
            </div>
            <div className="flex flex-col items-center justify-center w-full px-12 py-8">
                <div className="flex flex-col items-center justify-center w-full">
                    <Headings
                        type="h2"
                        content="Your Blogs"
                        classname="text-4xl font-semibold text-[#333] p-8"
                    />
                    {blogs.length > 0 ? (
                        <div className="max-h-[50rem] overflow-y-auto flex flex-col gap-10 items-center justify-start">
                            {blogs.map((blog) => (
                                <div className="w-full">
                                    <BlogCard blog={blog} />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div>No blogs found</div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Home;
