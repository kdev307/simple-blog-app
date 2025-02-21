interface LabelsProps {
    text: string;
    htmlFor: string;
}

function Labels({ text, htmlFor }: LabelsProps) {
    return (
        <label
            htmlFor={htmlFor}
            className="text-[1.8rem] font-semibold text-[#014210]"
        >
            {text}
        </label>
    );
}

export default Labels;
