import React, { Suspense } from "react";
import BlogDetailPageClient from "./BlogDetailPageClient";

export default function BlogDetailPage() {
    return (
        <Suspense fallback={<div>Loading blog detail...</div>}>
            <BlogDetailPageClient />
        </Suspense>
    );
}