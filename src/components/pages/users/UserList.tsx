import { Link } from "react-router-dom";
import Headings from "../../atoms/headings/Headings";
import Text from "../../atoms/text/Text";
import { User } from "../../../types";
import useAuth from "../../../hooks/useAuth";
import useFetchUsers from "../../../hooks/useFetchUsers";
import Loader from "../../atoms/loader/Loader";
import Error from "../../atoms/errors/Error";
import { routes } from "../../../constants/routes";
import ShimmerUsers from "../../templates/ShimmerUsers";

function UserList() {
    const { user } = useAuth();
    const { userList: users, loading, error } = useFetchUsers();

    return (
        <>
            <Headings
                type="h2"
                content="Fellow Bloggers"
                classname="font-bold text-5xl m-4 p-4 text-center text-[#333]"
            />
            {loading ? (
                <ShimmerUsers />
            ) : error ? (
                <Error error={error} />
            ) : (
                <div className="p-12 grid grid-cols-4 gap-12">
                    {!loading &&
                        users.map(
                            (usr: User) =>
                                user.id !== usr.id && (
                                    <UserCard key={usr.id} user={usr} />
                                )
                        )}
                </div>
            )}
        </>
    );
}

interface UserCardProps {
    user: User;
}

function UserCard({ user }: UserCardProps) {
    return (
        <div className="flex flex-col gap-8 border-2 p-12 rounded-lg border-[#8b6f4e]">
            <div className="flex items-center justify-between px-4">
                <Link to={`${routes.users}/${user.id}`}>
                    <img
                        src={user.profilePicture}
                        alt={`${user.firstName} ${user.lastName}`}
                        className="w-60 rounded-[50%]"
                    />
                </Link>
                <div className="flex flex-col items-start justify-start gap-12 text-lg">
                    <a
                        href={user.socialLinks.twitter}
                        target="_blank"
                        className="text-blue-500"
                    >
                        <Text type="pre" content="Twitter" />
                    </a>
                    <a
                        href={user.socialLinks.facebook}
                        target="_blank"
                        className="text-blue-700"
                    >
                        <Text type="pre" content="Facebook" />
                    </a>
                    <a
                        href={user.socialLinks.instagram}
                        target="_blank"
                        className="text-pink-500"
                    >
                        <Text type="pre" content="Instagram" />
                    </a>
                </div>
            </div>
            <Link to={`${routes.users}/${user.id}`}>
                <Headings
                    type="h3"
                    content={`${user.firstName + " " + user.lastName}`}
                    classname="text-3xl font-extrabold"
                />
            </Link>

            <Text type="para" content={user.bio} />
        </div>
    );
}

export default UserList;
