import * as React from "react";

interface FormInputProps {
    label: string;
    type: string;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    className?: string;
    required?: boolean; // ✅ Thêm dòng này
}

const FormInput: React.FC<FormInputProps> = ({
    label,
    type,
    name,
    value,
    onChange,
    className = "",
    required = false, // ✅ Default là false
}) => {
    return (
        <div className={className}>
            <label htmlFor={name} className="block mb-2 text-sm text-neutral-800 font-medium">
                {label}
            </label>
            <input
                id={name}
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                required={required} // ✅ Truyền thuộc tính required
                className="px-3 py-2 w-full text-base rounded-md border border-solid bg-neutral-800 border-zinc-300 text-stone-250 bg-stone-50"
            />
        </div>
    );
};

export default FormInput;
