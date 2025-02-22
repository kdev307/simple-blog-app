type ButtonProps = {
    content: string;
    onClick?: () => void;
};

function Buttons({ content, onClick }: ButtonProps) {
    return (
        <button
            className="px-6 py-3 rounded-md text-3xl bg-[#8B6F4E] text-white font-medium border-2 border-[#8b6f4e] hover:bg-[#5b4832] hover:text-white hover:border-black transition-all duration-300"
            onClick={onClick}
        >
            {content}
        </button>
    );
}

export default Buttons;
