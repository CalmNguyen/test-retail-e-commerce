import React from "react";

interface LoadingSpinnerProps {
    size?: number;
    color?: string;
}

export function LoadingSpinner({
    size = 24,
    color = "currentColor",
}: LoadingSpinnerProps) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            fill={color}
            className="animate-spin"
        >
            <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke={color}
                strokeWidth="4"
                fill="none"
            />
            <path
                className="opacity-75"
                fill={color}
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
        </svg>
    );
}
interface LoadingOverlayProps {
    isLoading: boolean;
}
export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ isLoading }) => {
    return (
        <>
            {isLoading && (
                <div className="fixed top-0 left-0 w-full h-full z-50 flex justify-center items-center bg-white/30 backdrop-blur-sm">
                    <div className="flex items-center bg-black/60 px-4 py-2 rounded text-white">
                        <LoadingSpinner size={20} color="white" />
                        <span className="ml-2">Generating...</span>
                    </div>
                </div>
            )}
        </>
    );
};
