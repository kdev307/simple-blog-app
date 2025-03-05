import { Link, useParams } from "react-router-dom";
import Headings from "../../atoms/headings/Headings";
import Text from "../../atoms/text/Text";
import Buttons from "../../atoms/buttons/Buttons";
import BlogCard from "../../organisms/blog-card/BlogCard";
import useFetchUserDetails from "../../../hooks/useFetchUserDetails";
import Loader from "../../atoms/loader/Loader";
import Error from "../../atoms/errors/Error";
import { Blog } from "../../../types";
// import useFetchBlogs from "../../../hooks/useFetchBlogs";
import useAuth from "../../../hooks/useAuth";
import { routes } from "../../../constants/routes";
import useFetchUserBlogs from "../../../hooks/useFetchUserBlogs";

function UserDetails() {
    const { id } = useParams<{ id: string }>();
    const { user } = useAuth();
    const {
        user: fetchedUser,
        loading: userLoading,
        error: userError,
    } = useFetchUserDetails(id);
    const {
        blogs: blogList,
        loading: blogsLoading,
        error: blogsError,
        // } = useFetchBlogs();
    } = useFetchUserBlogs(id);

    if (userLoading) {
        return <Loader />;
    }

    if (userError) {
        return <Error error={userError} />;
    }

    if (!fetchedUser) {
        return <Error error="User not found" />;
    }

    const userBlogs = blogList.filter((blog: Blog) => blog.userId === id);

    return (
        <div className="px-12 py-8 w-full">
            <Link to={routes.users}>
                <Buttons content="Go Back" />
            </Link>
            <div className="p-10 flex items-center justify-center">
                <div className="w-full">
                    <div className="flex items-center justify-start gap-12 p-4">
                        <img
                            src={fetchedUser.profilePicture}
                            alt={`${fetchedUser.firstName} ${fetchedUser.lastName}`}
                            className="w-80 rounded-full"
                        />
                        <div className="flex flex-col items-start justify-start gap-4">
                            <Headings
                                type="h2"
                                content={`${fetchedUser.firstName} ${fetchedUser.lastName}`}
                                classname="text-5xl font-bold text-[#333]"
                            />
                            <Text
                                type="pre"
                                content={`Username: ${fetchedUser.username}`}
                                className="text-2xl"
                            />
                            <Text
                                type="pre"
                                content={`Age: ${fetchedUser.age}`}
                                className="text-2xl"
                            />
                            <Text
                                type="pre"
                                content={`Gender: ${fetchedUser.gender}`}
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
                        <Text type="para" content={fetchedUser.bio} />
                    </div>

                    <div className="py-4">
                        <Headings
                            type="h3"
                            content="Social Links"
                            classname="text-3xl font-semibold text-[#333]"
                        />
                        <div className="flex gap-6 mt-4 text-xl font-semibold">
                            <a
                                href={fetchedUser.socialLinks.twitter}
                                target="_blank"
                                className="text-blue-500"
                            >
                                Twitter
                            </a>
                            <a
                                href={fetchedUser.socialLinks.facebook}
                                target="_blank"
                                className="text-blue-700"
                            >
                                Facebook
                            </a>
                            <a
                                href={fetchedUser.socialLinks.instagram}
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
                                content={`Total Posts: ${userBlogs.length}`}
                                className="text-2xl"
                            />
                            <Text
                                type="pre"
                                content={`Followers: ${fetchedUser.followers}`}
                                className="text-2xl"
                            />
                            <Text
                                type="pre"
                                content={`Following: ${fetchedUser.following}`}
                                className="text-2xl"
                            />
                            <Text
                                type="pre"
                                content={`Subscription Plan: ${fetchedUser.subscriptionPlan}`}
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
                            content={`Last login: ${new Date(fetchedUser.lastLogin).toLocaleDateString()} at ${new Date(fetchedUser.lastLogin).toLocaleTimeString()}`}
                            className="text-2xl"
                        />
                    </div>
                </div>

                <div className="flex flex-col items-center justify-center w-full px-12 py-8">
                    <div className="w-full">
                        <Headings
                            type="h2"
                            content={`${fetchedUser.firstName}'s Blog`}
                            classname="text-4xl font-semibold text-[#333] p-8 text-center"
                        />
                        {blogsLoading && <Loader />}
                        {blogsError && <Error error={blogsError} />}
                        {userBlogs.length > 0 ? (
                            <div className="max-h-[50rem] overflow-y-auto flex flex-col gap-10 items-center justify-start">
                                {userBlogs.map((blog) => (
                                    <BlogCard blog={blog} key={blog.id} />
                                ))}
                            </div>
                        ) : (
                            <div className="max-h-[50rem] overflow-y-auto flex flex-col gap-10 items-center justify-start text-2xl">
                                No blogs found
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default UserDetails;
