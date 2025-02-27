import { Link, useParams } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";
import Headings from "../../atoms/headings/Headings";
import Text from "../../atoms/text/Text";
import Buttons from "../../atoms/buttons/Buttons";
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

interface User {
    id: string;
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    username: string;
    age: number;
    gender: string;
    bio: string;
    profilePicture: string;
    socialLinks: {
        twitter: string;
        facebook: string;
        instagram: string;
    };
    totalPosts: number;
    followers: number;
    following: number;
    subscriptionPlan: string;
    lastLogin: string;
}

function UserDetails() {
    const { id } = useParams<{ id: string }>();
    const { isLoggedIn } = useContext(AuthContext);
    const [user, setUser] = useState<User | null>(null);
    const [blogs, setBlogs] = useState<Blog[]>([]);
    const [error, setError] = useState<string>("");

    useEffect(() => {
        if (isLoggedIn && id) {
            const fetchUser = async () => {
                try {
                    const userResponse = await axios.get(
                        `http://localhost:5000/users/${id}`
                    );
                    setUser(userResponse.data);
                } catch (error) {
                    setError("Error fetching user. Please try again later.");
                    console.error("Error fetching user:", error);
                }
            };

            fetchUser();
        }
    }, [isLoggedIn, id]);

    useEffect(() => {
        if (isLoggedIn && user?.id) {
            const fetchBlogs = async () => {
                try {
                    const response = await axios.get(
                        `http://localhost:5000/blogs?userId=${user.id}`
                    );
                    setBlogs(response.data);
                } catch (error) {
                    setError("Error fetching blogs. Please try again later.");
                    console.error("Error fetching blogs:", error);
                }
            };

            fetchBlogs();
        }
    }, [isLoggedIn, user?.id]);

    if (!user) {
        return <div>User not found!</div>;
    }

    return (
        <div className="px-12 py-8 w-full">
            <Link to="/users">
                <Buttons content="Go Back" />
            </Link>
            <div className="p-10 flex items-center justify-center">
                <div className="w-full">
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
                    <div className="w-full">
                        <Headings
                            type="h2"
                            content={`${user.firstName}'s Blog`}
                            classname="text-4xl font-semibold text-[#333] p-8"
                        />
                        {blogs.length > 0 ? (
                            <div className="max-h-[50rem] overflow-y-auto flex flex-col gap-10 items-center justify-start">
                                {blogs.map((blog) => (
                                    <BlogCard blog={blog} key={blog.id} />
                                ))}
                            </div>
                        ) : (
                            <div>No blogs found</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default UserDetails;
