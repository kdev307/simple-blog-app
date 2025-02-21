type ButtonProps = {
    content: string;
    onClick?: () => void;
};

function Buttons({ content, onClick }: ButtonProps) {
    return (
        <button
            className="px-6 py-3 rounded-md text-3xl bg-emerald-900 text-white font-medium border-2 border-emerald-900 hover:bg-emerald-700 transition-all duration-300"
            onClick={onClick}
        >
            {content}
        </button>
    );
}

export default Buttons;
