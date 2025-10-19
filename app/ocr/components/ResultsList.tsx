import Button from "./ui/button";
import { Progress } from "./ui/progress";
import type { OcrItem } from "../hooks/use-ocr";
import { Textarea } from "./ui/textarea";

export type ResultsListProps = {
  items: OcrItem[];
  onChangeText: (id: string, text: string) => void;
};

function downloadText(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename.endsWith(".txt") ? filename : `${filename}.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export default function ResultsList({ items, onChangeText }: ResultsListProps) {
  if (!items.length) return null;

  return (
    <div className="mt-8 flex flex-col gap-4">
      {items.map((item) => (
        <div
          key={item.id}
          className="flex items-start gap-4 rounded-xl border bg-card p-4 shadow-sm"
        >
          {/* ẢNH */}
          <div className="flex-shrink-0">
            <img
              src={item.image.url}
              alt={item.image.name}
              className="h-28 w-28 rounded-md object-cover"
            />
          </div>

          {/* TEXT / PROGRESS */}
          <div className="flex-1 space-y-2">
            {item.status === "processing" && (
              <div>
                <div className="text-sm text-muted-foreground mb-1">
                  Recognizing text… {item.progress}%
                </div>
                <Progress value={item.progress} />
              </div>
            )}
            {item.status === "error" && (
              <div className="text-sm text-destructive">
                {item.error || "Failed to process image."}
              </div>
            )}
            <Textarea
              className="min-h-32"
              value={item.text}
              onChange={(e) => onChangeText(item.id, e.target.value)}
              placeholder="Extracted text will appear here"
            />
          </div>

          {/* BUTTON */}
          <div className="flex flex-col justify-start">
            <Button
              variant="secondary"
              onClick={() =>
                downloadText(
                  item.image.name.replace(/\.[^.]+$/, ""),
                  item.text
                )
              }
              disabled={item.status !== "done" && !item.text}
              className="whitespace-nowrap"
            >
              Download .txt
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
