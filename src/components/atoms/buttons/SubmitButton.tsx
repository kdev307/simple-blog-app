type ButtonProps = {
    type?: "submit";
    value: string;
    onClick: () => void;
};

function SubmitButton({ type, value, onClick }: ButtonProps) {
    return (
        <button
            type={type}
            onClick={onClick}
            className="flex items-center justify-center gap-4 w-full my-8 p-3 font-bold text-3xl border-2 border-black bg-white rounded-lg hover:bg-black hover:text-white transition-all duration-300"
        >
            {value}
        </button>
    );
}

export default SubmitButton;
