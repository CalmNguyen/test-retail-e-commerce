"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import ImageDropzone from "./ImageDropzone";
import Button from "./ui/button";
import ResultsList from "./ResultsList";
import { UploadedImage, uploadFilesToCdn, validateImages } from "@/app/utils/cdn";
import { useOcr } from "../hooks/use-ocr";
import { logEvent } from "@/app/lib/ga";
import Cookies from "js-cookie";
import { toast } from "react-toastify";
import { Lang } from "@/app/lib/meta-i18n";
export interface OcrProps {
  lang: Lang;
}
type UploaderDict = Record<
  Lang,
  {
    imagesSelected: (count: number, max: number) => string;
    loginCta: string;
    guestLimitReached: string;
    removeSelection: string;
    submit: string;
    uploading: string;
    processing: string;
    clearAll: string;
  }
>;

const dict: UploaderDict = {
  en: {
    imagesSelected: (n, max) => `${n} image${n !== 1 ? "s" : ""} selected (Limit: ${max})`,
    loginCta: "Login to upload up to 50 images",
    guestLimitReached: "Guest limit reached — login to unlock more",
    removeSelection: "Remove selection",
    submit: "Submit",
    uploading: "Uploading…",
    processing: "Processing…",
    clearAll: "Clear All",
  },
  vi: {
    imagesSelected: (n, max) => `${n} ảnh đã chọn (Giới hạn: ${max})`,
    loginCta: "Đăng nhập để tải tối đa 50 ảnh",
    guestLimitReached: "Đã đạt giới hạn cho khách — hãy đăng nhập để mở khóa",
    removeSelection: "Xóa lựa chọn",
    submit: "Gửi",
    uploading: "Đang tải lên…",
    processing: "Đang xử lý…",
    clearAll: "Xóa tất cả",
  },
};
export default function Ocr({lang} : OcrProps) {
  const [user, setUser] = useState<any>(null);
  useEffect(() => {
    const loadUser = () => {
      const storedUser = localStorage.getItem("userInfo");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      } else {
        const cookieUser = Cookies.get("userInfo");
        if (cookieUser) setUser(JSON.parse(cookieUser));
        else setUser(null);
      }
      if (storedUser) {
        setMaxItems(50);
      }
    };

    loadUser();

    // 🔁 Lắng nghe thay đổi từ localStorage (khi login/logout)
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === "userInfo") {
        loadUser();
      }
    };
    window.addEventListener("storage", handleStorageChange);
    // console.log("User info updated from storage event.");

    // Dọn event khi unmount
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);
  const [localFiles, setLocalFiles] = useState<File[]>([]);
  const [uploaded, setUploaded] = useState<UploadedImage[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const { items, isProcessing, process, reset, updateText } = useOcr();
  const [maxItems, setMaxItems] = useState<number>(5);

  const hasSelection = localFiles.length > 0;
  const busy = isUploading || isProcessing;

  const onFiles = useCallback((files: File[]) => {
    console.log("Files dropped/selected:", files.length, maxItems);
    if (files.length > maxItems) {
      toast.error(`You can only upload up to ${maxItems} images at a time. Please login for more features.`);
      return;
    }
    const accepted = validateImages(files);
    if (!accepted.length) return;
    setLocalFiles((prev) => [...prev, ...accepted]);
  }, [maxItems]);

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

  const d = dict[lang]
  return (
    <>
      {/* Uploader Card */}
      <section className="mt-8">
        <div className="rounded-2xl border bg-white/70 shadow-sm backdrop-blur">
          <div className="p-6">
            <ImageDropzone lang={lang} onFiles={onFiles} disabled={busy} />

            {/* Selection toolbar */}
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              {/* <div className="flex items-center gap-2">
                <span
                  className={[
                    "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium",
                    hasSelection ? "border-indigo-200 text-indigo-700 bg-indigo-50" : "border-neutral-200 text-neutral-500 bg-neutral-50",
                  ].join(" ")}
                >
                  {`${localFiles.length} image${localFiles.length !== 1 ? "s" : ""} selected (Limit: ${maxItems})`}
                </span>
                <span className="truncate text-sm text-muted-foreground max-w-[60ch]">{selectionSummary}</span>
              </div> */}
              <div className="flex items-center gap-2">
                <span
                  className={[
                    "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium",
                    hasSelection
                      ? "border-indigo-200 text-indigo-700 bg-indigo-50"
                      : "border-neutral-200 text-neutral-500 bg-neutral-50",
                  ].join(" ")}
                >
                  {`${localFiles.length} image${localFiles.length !== 1 ? "s" : ""} selected (Limit: ${maxItems})`}
                </span>

                {/* 👉 CTA: chỉ hiện khi chưa login */}
                {!user && (
                  <button
                    type="button"
                    onClick={() => (window.location.href = "/login")} // hoặc openLoginModal()
                    className="text-xs font-medium text-blue-600 hover:underline whitespace-nowrap"
                  >
                    {d.loginCta}
                  </button>
                )}

                {/* (tuỳ chọn) Cảnh báo khi chạm trần guest */}
                {!user && localFiles.length > maxItems && (
                  <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium border-rose-200 text-rose-700 bg-rose-50">
                    {d.guestLimitReached}
                  </span>
                )}

                <span className="truncate text-sm text-muted-foreground max-w-[60ch]">
                  {selectionSummary}
                </span>
              </div>


              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  onClick={() => setLocalFiles([])}
                  disabled={!hasSelection || busy}
                  className="whitespace-nowrap"
                >
                  {d.removeSelection}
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
                  {isUploading ? d.uploading : isProcessing ? d.processing : d.submit}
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
                  {d.clearAll}
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}