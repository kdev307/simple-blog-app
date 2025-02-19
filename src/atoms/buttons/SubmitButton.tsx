type ButtonProps = {
    type?: "submit";
    value: string;
    onClick: () => void;
};

function SubmitButton({ type, value, onClick }: ButtonProps) {
    return (
        <button type={type} onClick={onClick}>
            {value}
        </button>
    );
}

export default SubmitButton;
