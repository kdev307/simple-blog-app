type ButtonProps = {
    content: string;
    onClick?: () => void;
    className?: string;
    disabled?: boolean;
};

function Buttons({ content, onClick, className, disabled }: ButtonProps) {
    return (
        <button
            className={`${className} pointer px-6 py-3 text-center rounded-md text-3xl w-full bg-[#8b6f4e] text-white font-medium border-2 border-[#8b6f4e] hover:bg-[#5b4832] hover:text-white hover:border-black transition-all duration-300 `}
            onClick={onClick}
            disabled={disabled}
        >
            {content}
        </button>
    );
}

export default Buttons;
