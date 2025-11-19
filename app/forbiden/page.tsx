'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function ForbiddenPage() {
    const router = useRouter();
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);
    if (!mounted) return null; // tránh lỗi render mismatch giữa server và client

    return (
        <div className="flex flex-col items-center justify-center min-h-screen text-center bg-white">
            <h1 className="text-5xl font-bold mb-4 text-black">403 - Forbidden</h1>
            <p className="text-gray-600 mb-6 max-w-md">
                🚫 You don’t have permission to access this page.
                <br />
                Please contact your administrator if you believe this is a mistake.
            </p>
            <button
                onClick={() => {
                    router.back();
                    setTimeout(() => router.back(), 100); // delay 1 tí cho browser xử lý
                }}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
                🔙 Go Back
            </button>
        </div>
    );
}