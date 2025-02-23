import Headings from "../../atoms/headings/Headings";
import Text from "../../atoms/text/Text";
import dummyUserData from "../../users.json";

interface User {
    firstName: string;
    lastName: string;
    username: string;
    gender: string;
    bio: string;
    profilePicture: string;
    totalPosts: number;
    followers: number;
    following: number;
}

function UserList() {
    return (
        <div className="p-12 grid grid-cols-4 gap-12">
            {dummyUserData.map((user: User, index: number) => (
                <UserCard key={index} user={user} />
            ))}
        </div>
    );
}

interface UserCardProps {
    user: User;
}

function UserCard({ user }: UserCardProps) {
    return (
        <div className="flex flex-col gap-8 border-2 p-12 rounded-lg border-[#8b6f4e]">
            <div className="flex items-center justify-between px-4">
                <img
                    src={user.profilePicture}
                    alt={`${user.firstName} ${user.lastName}`}
                    className="w-60 rounded-[50%]"
                />
                <div className="flex flex-col items-start justify-start gap-12">
                    <Text
                        type="pre"
                        content={`Total Posts: ${user.totalPosts}`}
                    />
                    <Text type="pre" content={`Followers: ${user.followers}`} />
                    <Text
                        type="pre"
                        content={`Followings: ${user.following}`}
                    />
                </div>
            </div>
            <Headings
                type="h3"
                content={`${user.firstName + " " + user.lastName}`}
                classname="text-3xl font-extrabold"
            />

            <Text type="para" content={user.bio} />
        </div>
    );
}

export default UserList;
