"use client";
import { useState } from "react";
import { Search } from "lucide-react"; // icon đẹp

export default function BlogSearch({ onSearch }: { onSearch: (query: string) => void }) {
    const [query, setQuery] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await onSearch(query.trim());
    };

    return (
        <form onSubmit={handleSubmit} className="mb-6 flex items-center gap-2">
            <input
                type="text"
                placeholder="Search blogs..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-50 border rounded-lg px-4 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 text-black"
            />
            <button
                type="submit"
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
            >
                <Search size={18} />
            </button>
        </form>
    );
}
