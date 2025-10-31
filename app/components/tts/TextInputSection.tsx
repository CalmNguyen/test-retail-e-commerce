import React from "react";

interface TextInputSectionProps {
    text: string;
    maxChars: number;
    onTextChange: (text: string) => void;
}
const TextInputSection: React.FC<TextInputSectionProps> = ({
    text,
    maxChars,
    onTextChange,
}: TextInputSectionProps) => {
    const isOverLimit = text.length > maxChars;

    return (
        <div>
            <textarea
                placeholder="Enter text to convert to speech..."
                className="p-4 w-full text-base rounded-lg border-[0.5px] border-solid resize-none border-stone-400 border-opacity-50 h-[200px] sm:h-[300px] md:h-[348px] lg:h-[400px] bg-gray-100 text-stone-900 focus:outline-none focus:border-[0.5px] focus:border-black/50"
                value={text}
                onInput={(event) =>
                    onTextChange((event.target as HTMLTextAreaElement).value)
                }
                aria-label="Text to convert to speech"
            />
            <div
                className="mt-2 text-sm"
                style={{
                    color: isOverLimit ? "rgb(197, 40, 40)" : "rgb(138, 143, 152)",
                }}
            >
                <span>{text.length}</span>
                <span>/</span>
                <span>{maxChars}</span>
                <span> characters. (Login to generate longer voice files)</span>
            </div>
            <div
                className="mt-2 text-sm"
                style={{
                    color: "rgb(138, 143, 152)",
                }}
            >
                <span className="text-stone-600">You should remove newline characters to make the speech flow more smoothly. Sentences should have proper punctuation and should not be too long, as this can cause interruptions in the speech.</span>
            </div>
        </div>
    );
}
export default React.memo(TextInputSection);