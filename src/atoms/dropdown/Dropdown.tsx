interface DropdownProps {
    value: string;
    name?: string;
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    options: string[];
    label: string;
}

function Dropdown({ value, name, onChange, options, label }: DropdownProps) {
    return (
        <div>
            <label className="block text-xl text-[#222]" htmlFor={name}>
                {label}
            </label>
            <select
                value={value}
                name={name}
                onChange={onChange}
                className="w-full p-4 text-xl box-border border rounded-md border-[#222] text-[#000] placeholder:text-[#222] placeholder:text-xl placeholder-opacity-50 bg-[#fff]"
            >
                <option value="">Select {label}</option>
                {options.map((option, index) => (
                    <option key={index} value={option}>
                        {option}
                    </option>
                ))}
            </select>
        </div>
    );
}

export default Dropdown;
