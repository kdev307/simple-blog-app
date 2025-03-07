function ShimmerBlogDetails() {
    return (
        <div className="px-12 py-8 animate-pulse">
            <div className="mt-20 h-16 w-3/4 bg-[#dcd4ca] rounded mb-4"></div>
            <div className="flex items-center justify-start gap-40 p-4">
                <div className="h-12 w-1/4 bg-[#dcd4ca] rounded"></div>
                <div className="h-12 w-1/4 bg-[#dcd4ca] rounded"></div>
            </div>
            <div className="flex flex-wrap gap-5 mt-8">
                {Array(5)
                    .fill(0)
                    .map((_, idx) => (
                        <div
                            key={idx}
                            className="h-10 w-20 bg-[#dcd4ca] rounded"
                        ></div>
                    ))}
            </div>
            <div className="h-100 w-full bg-[#dcd4ca] rounded py-10 mt-8"></div>
            <div className="border-t border-[#dcd4ca] mt-10 py-8">
                <div className="h-10 w-1/4 bg-[#dcd4ca] rounded mb-4"></div>

                <div className="border-b border-[#dcd4ca] mb-4 pb-4">
                    <div className="h-8 w-1/4 bg-[#dcd4ca] rounded mb-2"></div>
                    <div className="h-8 w-1/4 bg-[#dcd4ca] rounded mb-2"></div>
                    <div className="h-8 w-3/4 bg-[#dcd4ca] rounded mt-2"></div>
                </div>
            </div>
        </div>
    );
}

export default ShimmerBlogDetails;
