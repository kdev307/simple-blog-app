function ShimmerUserDetails() {
    return (
        <div
            className="p-10 flex items-center justify-center animate-pulse"
            data-testid="shimmer-loading"
        >
            <div className="px-12 py-8 w-full">
                <div className="h-8 bg-[#dcd4ca] rounded w-1/4 mb-4"></div>
                <div className="flex items-center justify-start gap-12 p-4">
                    <div className="w-80 h-80 bg-[#dcd4ca] rounded-full"></div>
                    <div className="flex flex-col items-start justify-start gap-4">
                        <div className="h-10 bg-[#dcd4ca] rounded w-1/2"></div>
                        <div className="h-6 bg-[#dcd4ca] rounded w-1/3"></div>
                        <div className="h-6 bg-[#dcd4ca] rounded w-1/4"></div>
                        <div className="h-6 bg-[#dcd4ca] rounded w-1/4"></div>
                    </div>
                </div>

                <div className="py-4">
                    <div className="h-8 bg-[#dcd4ca] rounded w-1/4 mb-4"></div>
                    <div className="h-6 bg-[#dcd4ca] rounded w-full"></div>
                </div>

                <div className="py-4">
                    <div className="h-8 bg-[#dcd4ca] rounded w-1/4 mb-4"></div>
                    <div className="flex gap-6 mt-4">
                        <div className="h-6 bg-[#dcd4ca] rounded w-1/6"></div>
                        <div className="h-6 bg-[#dcd4ca] rounded w-1/6"></div>
                        <div className="h-6 bg-[#dcd4ca] rounded w-1/6"></div>
                    </div>
                </div>

                <div className="py-4">
                    <div className="h-8 bg-[#dcd4ca] rounded w-1/4 mb-4"></div>
                    <div className="flex gap-12">
                        <div className="h-6 bg-[#dcd4ca] rounded w-1/6"></div>
                        <div className="h-6 bg-[#dcd4ca] rounded w-1/6"></div>
                        <div className="h-6 bg-[#dcd4ca] rounded w-1/6"></div>
                        <div className="h-6 bg-[#dcd4ca] rounded w-1/6"></div>
                    </div>
                </div>

                <div className="py-4">
                    <div className="h-8 bg-[#dcd4ca] rounded w-1/4 mb-4"></div>
                    <div className="h-6 bg-[#dcd4ca] rounded w-1/2"></div>
                </div>
            </div>
            <div className="flex flex-col items-center justify-center w-full px-12 py-8">
                <div className="flex flex-col items-center justify-center w-full">
                    <div className="h-10 bg-[#dcd4ca] rounded w-1/4 mb-8"></div>
                    <div className="max-h-[50rem] overflow-y-auto flex flex-col gap-10 items-center justify-start w-full">
                        <div className="h-80 bg-[#dcd4ca] rounded w-full"></div>
                        <div className="h-80 bg-[#dcd4ca] rounded w-full"></div>
                        <div className="h-80 bg-[#dcd4ca] rounded w-full"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ShimmerUserDetails;
