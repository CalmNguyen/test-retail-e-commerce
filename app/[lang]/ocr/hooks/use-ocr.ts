// import { useCallback, useState } from "react";
// import Tesseract from "tesseract.js";
// import type { UploadedImage } from "../utils/cdn";

// export type OcrItem = {
//   id: string;
//   image: UploadedImage;
//   text: string;
//   status: "idle" | "processing" | "done" | "error";
//   progress: number; // 0-100
//   error?: string;
// };

// export function useOcr() {
//   const [items, setItems] = useState<OcrItem[]>([]);
//   const [isProcessing, setIsProcessing] = useState(false);

//   const reset = useCallback(() => {
//     setItems([]);
//     setIsProcessing(false);
//   }, []);

//   const process = useCallback(async (images: UploadedImage[]) => {
//     setIsProcessing(true);
//     setItems(
//       images.map((image) => ({
//         id: image.id,
//         image,
//         text: "",
//         status: "processing",
//         progress: 0,
//       })),
//     );

//     const updated: OcrItem[] = [];

//     for (const img of images) {
//       let current: OcrItem = {
//         id: img.id,
//         image: img,
//         text: "",
//         status: "processing",
//         progress: 0,
//       };
//       setItems((prev) => prev.map((p) => (p.id === img.id ? current : p)));

//       try {
//         const { data } = await Tesseract.recognize(img.file, "eng", {
//           logger: (m) => {
//             if (m.status === "recognizing text") {
//               const pct = Math.max(0, Math.min(100, Math.round((m.progress || 0) * 100)));
//               current = { ...current, progress: pct };
//               setItems((prev) => prev.map((p) => (p.id === img.id ? { ...p, progress: pct } : p)));
//             }
//           },
//         });
//         current = { ...current, status: "done", text: data.text ?? "", progress: 100 };
//         updated.push(current);
//         setItems((prev) => prev.map((p) => (p.id === img.id ? current : p)));
//       } catch (e: any) {
//         current = {
//           ...current,
//           status: "error",
//           error: e?.message || "OCR failed",
//         };
//         updated.push(current);
//         setItems((prev) => prev.map((p) => (p.id === img.id ? current : p)));
//       }
//     }

//     setIsProcessing(false);
//     return updated;
//   }, []);

//   const updateText = useCallback((id: string, text: string) => {
//     setItems((prev) => prev.map((p) => (p.id === id ? { ...p, text } : p)));
//   }, []);

//   return { items, isProcessing, process, reset, updateText };
// }
import { useCallback, useState } from "react";
import Tesseract from "tesseract.js";
import type { UploadedImage } from "../../../utils/cdn";

export type OcrItem = {
  id: string;
  image: UploadedImage;
  text: string;
  status: "idle" | "processing" | "done" | "error";
  progress: number; // 0-100
  error?: string;
};

export function useOcr() {
  const [items, setItems] = useState<OcrItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const reset = useCallback(() => {
    setItems([]);
    setIsProcessing(false);
  }, []);

  // helper: chạy pool concurrency
  async function runWithConcurrency<T>(
  inputs: T[],
  limit: number,
  worker: (input: T, index: number) => Promise<void>
): Promise<void> {
  const executing = new Set<Promise<void>>();

  // 👇 Thêm kiểu trả về Promise<void> để tránh lỗi TS7023
  const enqueue = async (input: T, index: number): Promise<void> => {
    const p = worker(input, index).finally(() => executing.delete(p));
    executing.add(p);

    if (executing.size >= limit) {
      await Promise.race(executing);
    }
  };

  for (let i = 0; i < inputs.length; i++) {
    await enqueue(inputs[i], i);
  }

  await Promise.all(executing);
}

  const process = useCallback(async (images: UploadedImage[]) => {
    setIsProcessing(true);
    setItems(
      images.map((image) => ({
        id: image.id,
        image,
        text: "",
        status: "processing",
        progress: 0,
      }))
    );

    // Chọn mức song song hợp lý (2–4). Có thể dựa vào hardware:
    const MAX_CONCURRENCY = Math.min(
      4,
      Math.max(2, (typeof navigator !== "undefined" && (navigator as any).hardwareConcurrency) ? (navigator as any).hardwareConcurrency - 2 : 2)
    );

    const results: OcrItem[] = [];

    const worker = async (img: UploadedImage) => {
      let current: OcrItem = {
        id: img.id,
        image: img,
        text: "",
        status: "processing",
        progress: 0,
      };

      // set trạng thái "processing" cho item này
      setItems((prev) => prev.map((p) => (p.id === img.id ? current : p)));

      try {
        const { data } = await Tesseract.recognize(img.file, "eng", {
          logger: (m) => {
            if (m?.status === "recognizing text") {
              const pct = Math.max(0, Math.min(100, Math.round((m.progress || 0) * 100)));
              current = { ...current, progress: pct };
              setItems((prev) => prev.map((p) => (p.id === img.id ? { ...p, progress: pct } : p)));
            }
          },
        });

        current = { ...current, status: "done", text: data.text ?? "", progress: 100 };
        results.push(current);
        setItems((prev) => prev.map((p) => (p.id === img.id ? current : p)));
      } catch (e: any) {
        current = { ...current, status: "error", error: e?.message || "OCR failed" };
        results.push(current);
        setItems((prev) => prev.map((p) => (p.id === img.id ? current : p)));
      }
    };

    await runWithConcurrency(images, MAX_CONCURRENCY, (img) => worker(img));

    setIsProcessing(false);
    return results;
  }, []);

  const updateText = useCallback((id: string, text: string) => {
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, text } : p)));
  }, []);

  return { items, isProcessing, process, reset, updateText };
}
