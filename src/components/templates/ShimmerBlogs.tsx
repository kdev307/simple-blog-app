import React from "react";

function ShimmerBlogs() {
    return (
        <div className="p-12 grid grid-cols-3 gap-12 animate-pulse">
            {Array(6)
                .fill(0)
                .map((_, index) => (
                    <div
                        key={index}
                        className="flex flex-col h-[29rem] gap-8 p-12 rounded-lg bg-[#e8e2dc]"
                    >
                        <div className="h-10 bg-[#dcd4ca] rounded w-3/4"></div>
                        <div className="h-8 bg-[#dcd4ca] rounded w-full"></div>
                        <div className="h-8 bg-[#dcd4ca] rounded w-full"></div>
                        <div className="h-8 bg-[#dcd4ca] rounded w-full"></div>
                    </div>
                ))}
        </div>
    );
}

export default ShimmerBlogs;
