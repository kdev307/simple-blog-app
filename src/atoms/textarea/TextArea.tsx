interface TextareaProps {
    value: string;
    onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    placeholder: string;
    className?: string;
}

function TextArea({ value, onChange, placeholder, className }: TextareaProps) {
    return (
        <div>
            <textarea
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className={`${className} w-full p-4 min-h-40 text-xl box-border border rounded-md border-[#222] text-[#000] placeholder:-[#222] placeholder:text-xl placeholder-opacity-50 bg-[#fff]`}
            />
        </div>
    );
}

export default TextArea;
