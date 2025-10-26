"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import ImageDropzone from "./ImageDropzone";
import Button from "./ui/button";
import ResultsList from "./ResultsList";
import { UploadedImage, uploadFilesToCdn, validateImages } from "@/app/utils/cdn";
import { useOcr } from "../hooks/use-ocr";
import { log } from "console";
import { logEvent } from "@/app/lib/ga";

export default function Ocr(){
    const [localFiles, setLocalFiles] = useState<File[]>([]);
  const [uploaded, setUploaded] = useState<UploadedImage[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const { items, isProcessing, process, reset, updateText } = useOcr();

  const hasSelection = localFiles.length > 0;
  const busy = isUploading || isProcessing;

  const onFiles = useCallback((files: File[]) => {
    const accepted = validateImages(files);
    if (!accepted.length) return;
    setLocalFiles((prev) => [...prev, ...accepted]);
  }, []);

  const clearAll = useCallback(() => {
    uploaded.forEach((u) => URL.revokeObjectURL(u.url));
    setLocalFiles([]);
    setUploaded([]);
    reset();
  }, [reset, uploaded]);

  const submit = useCallback(async () => {
    if (!localFiles.length || busy) return;
    setIsUploading(true);
    try {
      const up = await uploadFilesToCdn(localFiles);
      setUploaded(up);
      await process(up);
    } finally {
      setIsUploading(false);
    }
  }, [localFiles, process, busy]);

  const selectionSummary = useMemo(() => {
    if (!localFiles.length) return "No images selected";
    const names = localFiles.map((f) => f.name).slice(0, 3).join(", ");
    const more = localFiles.length > 3 ? ` +${localFiles.length - 3} more` : "";
    return `${names}${more}`;
  }, [localFiles]);

  // Preview URLs cho strip ảnh (trước khi upload)
  const previews = useMemo(
    () => localFiles.map((f) => ({ name: f.name, url: URL.createObjectURL(f) })),
    [localFiles]
  );
  useEffect(() => {
    return () => previews.forEach((p) => URL.revokeObjectURL(p.url));
  }, [previews]);
    return (
        <>
        {/* Uploader Card */}
      <section className="mt-8">
        <div className="rounded-2xl border bg-white/70 shadow-sm backdrop-blur">
          <div className="p-6">
            <ImageDropzone onFiles={onFiles} disabled={busy} />

            {/* Selection toolbar */}
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2">
                <span
                  className={[
                    "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium",
                    hasSelection ? "border-indigo-200 text-indigo-700 bg-indigo-50" : "border-neutral-200 text-neutral-500 bg-neutral-50",
                  ].join(" ")}
                >
                  {hasSelection ? `${localFiles.length} selected` : "No images selected"}
                </span>
                <span className="truncate text-sm text-muted-foreground max-w-[60ch]">{selectionSummary}</span>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  onClick={() => setLocalFiles([])}
                  disabled={!hasSelection || busy}
                  className="whitespace-nowrap"
                >
                  Remove selection
                </Button>
                <Button
                  onClick={async () => {
                    logEvent("submit_ocr", "ocr", "Submit button clicked");
                    await submit();
                  }}
                  disabled={!hasSelection || busy}
                  className="whitespace-nowrap"
                  aria-busy={busy}
                >
                  {isUploading ? "Uploading…" : isProcessing ? "Processing…" : "Submit"}
                </Button>
              </div>
            </div>

            {/* Preview strip */}
            {previews.length > 0 && (
              <div className="mt-4 overflow-x-auto">
                <div className="flex gap-3 pb-1">
                  {previews.map((p) => (
                    <div key={p.url} className="flex w-28 flex-col items-center gap-1">
                      <img
                        src={p.url}
                        alt={p.name}
                        className="h-24 w-24 rounded-lg object-cover ring-1 ring-black/5"
                      />
                      <span className="line-clamp-1 w-full text-center text-[11px] text-neutral-500">
                        {p.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="mt-10">
        <div className="mx-auto max-w-5xl">
          <ResultsList items={items} onChangeText={updateText} />
          {items.length > 0 && (
            <div className="sticky bottom-4 mt-6 flex justify-end">
              <div className="rounded-xl border bg-white/80 px-3 py-2 shadow-sm backdrop-blur">
                <Button variant="destructive" onClick={clearAll}>
                  Clear All
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>
        </>
    )
}