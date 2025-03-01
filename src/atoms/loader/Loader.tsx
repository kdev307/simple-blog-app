import Headings from "../headings/Headings";

function Loader() {
    return (
        <>
            <div className="flex flex-col justify-center items-center min-h-screen">
                <div className="w-20 h-10 border-4 border-t-4 border-[#8b6f4e] rounded-full animate-spin"></div>
                <Headings
                    type="h5"
                    content="Loading..."
                    classname="font-bold text-2xl m-4 p-4 text-center text-[#8b6f4e]"
                />
            </div>
        </>
    );
}

export default Loader;
