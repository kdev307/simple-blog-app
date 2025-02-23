import Headings from "../../atoms/headings/Headings";
// import Text from "../../atoms/text/Text";

// interface LoggedUser {
//     loggedInUser: any;
// }

function Home() {
    // console.log("Logged IN USer: ", loggedInUser);
    return (
        <Headings type="h1" content="Hello World" classname="" />
        //     <div className="px-12 py-8 w-full">
        //         <Headings
        //             type="h3"
        //             content={`Hey ${loggedInUser.firstName}, check your info`}
        //             classname="text-3xl font-bold text-[#333]"
        //         />
        //         <div className="flex items-center justify-start gap-12 p-4">
        //             <img
        //                 src={loggedInUser.profilePicture}
        //                 alt={`${loggedInUser.firstName} ${loggedInUser.lastName}`}
        //                 className="w-80 rounded-full"
        //             />
        //             <div className="flex flex-col items-start justify-start gap-4">
        //                 <Headings
        //                     type="h2"
        //                     content={`${loggedInUser.firstName} ${loggedInUser.lastName}`}
        //                     classname="text-5xl font-bold text-[#333]"
        //                 />
        //                 <Text
        //                     type="pre"
        //                     content={`Username: ${loggedInUser.username}`}
        //                     className="text-2xl"
        //                 />
        //                 <Text
        //                     type="pre"
        //                     content={`Age: ${loggedInUser.age}`}
        //                     className="text-2xl"
        //                 />
        //                 <Text
        //                     type="pre"
        //                     content={`Gender: ${loggedInUser.gender}`}
        //                     className="text-2xl"
        //                 />
        //             </div>
        //         </div>

        //         <div className="py-4">
        //             <Headings
        //                 type="h3"
        //                 content="Bio"
        //                 classname="text-3xl font-semibold text-[#333]"
        //             />
        //             <Text type="para" content={loggedInUser.bio} />
        //         </div>

        //         <div className="py-4">
        //             <Headings
        //                 type="h3"
        //                 content="Social Links"
        //                 classname="text-3xl font-semibold text-[#333]"
        //             />
        //             <div className="flex gap-6 mt-4 text-xl font-semibold">
        //                 <a
        //                     href={loggedInUser.socialLinks.twitter}
        //                     target="_blank"
        //                     className="text-blue-500"
        //                 >
        //                     Twitter
        //                 </a>
        //                 <a
        //                     href={loggedInUser.socialLinks.facebook}
        //                     target="_blank"
        //                     className="text-blue-700"
        //                 >
        //                     Facebook
        //                 </a>
        //                 <a
        //                     href={loggedInUser.socialLinks.instagram}
        //                     target="_blank"
        //                     className="text-pink-500"
        //                 >
        //                     Instagram
        //                 </a>
        //             </div>
        //         </div>

        //         <div className="py-4">
        //             <Headings
        //                 type="h3"
        //                 content="Stats"
        //                 classname="text-3xl font-semibold text-[#333]"
        //             />
        //             <div className="flex gap-12">
        //                 <Text
        //                     type="pre"
        //                     content={`Total Posts: ${loggedInUser.totalPosts}`}
        //                     className="text-2xl"
        //                 />
        //                 <Text
        //                     type="pre"
        //                     content={`Followers: ${loggedInUser.followers}`}
        //                     className="text-2xl"
        //                 />
        //                 <Text
        //                     type="pre"
        //                     content={`Following: ${loggedInUser.following}`}
        //                     className="text-2xl"
        //                 />
        //                 <Text
        //                     type="pre"
        //                     content={`Subscription Plan: ${loggedInUser.subscriptionPlan}`}
        //                     className="text-2xl"
        //                 />
        //             </div>
        //         </div>

        //         <div className="py-4">
        //             <Headings
        //                 type="h3"
        //                 content="Last Login"
        //                 classname="text-3xl font-semibold text-[#333]"
        //             />
        //             <Text
        //                 type="pre"
        //                 content={`Last login: ${new Date(loggedInUser.lastLogin).toLocaleDateString()} at ${new Date(loggedInUser.lastLogin).toLocaleTimeString()}`}
        //                 className="text-2xl"
        //             />
        //         </div>
        //     </div>
    );
}

export default Home;
