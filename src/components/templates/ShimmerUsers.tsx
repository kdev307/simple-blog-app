import React from "react";

function ShimmerUsers() {
    return (
        <>
            <div className="p-12 grid grid-cols-4 gap-12 animate-pulse">
                {Array(8)
                    .fill(0)
                    .map((_, index) => (
                        <div
                            key={index}
                            className="flex flex-col gap-8  p-12 rounded-lg bg-[#e8e2dc] "
                        >
                            <div className="flex items-center justify-between px-4">
                                <div className="w-60 h-60 bg-[#dcd4ca] rounded-full "></div>
                                <div className="flex flex-col items-start justify-start gap-12 text-lg">
                                    <div className="h-6 bg-[#dcd4ca] rounded w-24 "></div>
                                    <div className="h-6 bg-[#dcd4ca] rounded w-24 "></div>
                                    <div className="h-6 bg-[#dcd4ca] rounded w-24 "></div>
                                </div>
                            </div>
                            <div className="h-8 bg-[#dcd4ca] rounded w-3/4 "></div>
                            <div className="h-6 bg-[#dcd4ca] rounded w-full "></div>
                        </div>
                    ))}
            </div>
        </>
    );
}

export default ShimmerUsers;
