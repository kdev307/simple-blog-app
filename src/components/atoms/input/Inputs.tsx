import React from "react";

interface InputProps {
    type: string;
    name?: string;
    placeholder?: string;
    value?: string | number;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onKeyDown?: (e: React.KeyboardEvent) => void;
    required?: boolean;
    className?: string;
}

const Inputs = React.forwardRef<HTMLInputElement, InputProps>(
    (
        {
            type,
            name,
            placeholder,
            value,
            onChange,
            onKeyDown,
            className,
            required = true,
        },
        ref
    ) => {
        return (
            <input
                type={type}
                name={name}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                onKeyDown={onKeyDown}
                required={required}
                className={`${className} w-full p-4 text-xl box-border border rounded-md border-[#222] text-[#000] placeholder:text-[#666] placeholder:text-xl placeholder-opacity-50 bg-[#fff]`}
                ref={ref}
            />
        );
    }
);

export default Inputs;
