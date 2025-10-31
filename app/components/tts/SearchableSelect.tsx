"use client";

import React, { useState, useRef, useEffect } from "react";

interface Option {
    id: string;
    name: string;
}

interface SearchableSelectProps {
    options: Option[];
    value: string;
    onChange: (value: string) => void;
    placeholder: string;
    disabled?: boolean;
    className?: string;
    style?: React.CSSProperties;
    ariaLabel?: string;
}

function SearchableSelect({
    options,
    value,
    onChange,
    placeholder,
    disabled = false,
    className = "",
    style = {},
    ariaLabel,
}: SearchableSelectProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const dropdownRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    console.log("SearchableSelect select language")
    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    // Focus input when dropdown opens
    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    const filteredOptions = options.filter((option) =>
        option.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );

    const selectedOption = options.find((option) => option.id === value);

    function handleToggle() {
        if (!disabled) {
            setIsOpen(!isOpen);
            setSearchTerm("");
        }
    }

    function handleSelect(optionId: string) {
        onChange(optionId);
        setIsOpen(false);
        setSearchTerm("");
    }

    return (
        <div className="relative" ref={dropdownRef}>
            <div
                className={`flex items-center justify-between p-3 w-full text-base rounded-lg border border-solid bg-stone-200 border-stone-400 border-opacity-10 text-black cursor-pointer break-words ${className}`}
                onClick={handleToggle}
                style={{
                    ...style,
                    opacity: disabled ? 0.5 : 1,
                }}
                aria-label={ariaLabel}
                aria-expanded={isOpen}
                aria-haspopup="listbox"
                role="combobox"
            >
                <span>{selectedOption ? selectedOption.name : placeholder}</span>
                <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                >
                    <path
                        d="M2 4L6 8L10 4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </div>

            {isOpen && (
                <div className="absolute z-10 mt-1 w-full rounded-lg border border-solid bg-stone-100 border-white border-opacity-10 shadow-lg">
                    <div className="p-2">
                        <input
                            ref={inputRef}
                            type="text"
                            className="p-2 w-full text-base rounded-lg border border-solid bg-white border-white border-opacity-10 text-black"
                            placeholder="Search..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            onClick={(e) => e.stopPropagation()}
                        />
                    </div>
                    <ul className="max-h-60 overflow-auto py-1 m-0" role="listbox">
                        {filteredOptions.length > 0 ? (
                            filteredOptions.map((option) => (
                                <li
                                    key={option.id}
                                    className={`px-4 py-2 cursor-pointer hover:bg-zinc-200 text-black ${option.id === value ? "bg-zinc-200" : ""
                                        }`}
                                    onClick={() => handleSelect(option.id)}
                                    role="option"
                                    aria-selected={option.id === value}
                                >
                                    {option.name}
                                </li>
                            ))
                        ) : (
                            <li className="px-4 py-2 text-neutral-400">No results found</li>
                        )}
                    </ul>
                </div>
            )}
        </div>
    );
}
export default React.memo(SearchableSelect);