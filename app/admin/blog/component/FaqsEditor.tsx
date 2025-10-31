"use client";
import { useEffect, useMemo, useState } from "react";

export type FaqItem = { q: string; a: string; order?: number };

function move<T>(arr: T[], from: number, to: number) {
  const next = arr.slice();
  const item = next.splice(from, 1)[0];
  next.splice(to, 0, item);
  return next;
}

// ---- Heuristics: parse nhiều định dạng nhập vào ----
function tryParseJson<T = any>(s: string | undefined | null): T | null {
  if (!s) return null;
  try {
    return JSON.parse(s);
  } catch {
    return null;
  }
}

// nhận: [{q,a}], [["q","a"]], [{question, answer}], string lines "Q:.. A:..", "q - a"
function extractFaqsFromAny(raw: unknown): FaqItem[] {
  if (!raw) return [];

  // 1) Array các object chuẩn
  if (Array.isArray(raw)) {
    // a) [{q,a}] hoặc [{question,answer}]
    if (raw.length && typeof raw[0] === "object" && !Array.isArray(raw[0])) {
      return (raw as any[]).map((x) => ({
        q: String(x?.q ?? x?.question ?? "").trim(),
        a: String(x?.a ?? x?.answer ?? "").trim(),
      }));
    }
    // b) [["q","a"], ...]
    if (raw.length && Array.isArray(raw[0])) {
      return (raw as any[]).map((pair) => ({
        q: String(pair?.[0] ?? "").trim(),
        a: String(pair?.[1] ?? "").trim(),
      }));
    }
  }

  // 2) String nhiều dòng: hỗ trợ các mẫu đơn giản
  if (typeof raw === "string") {
    const lines = raw
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    const res: FaqItem[] = [];
    let bufQ = "";
    for (const line of lines) {
      // Mẫu "Q: ...", "A: ..."
      if (/^q\s*[:\-]/i.test(line)) {
        bufQ = line.replace(/^q\s*[:\-]\s*/i, "").trim();
        continue;
      }
      if (/^a\s*[:\-]/i.test(line)) {
        const a = line.replace(/^a\s*[:\-]\s*/i, "").trim();
        if (bufQ) {
          res.push({ q: bufQ, a });
          bufQ = "";
        }
        continue;
      }

      // Mẫu "question - answer" hoặc "question: answer"
      const m = line.match(/^(.*?)[\-:]\s+(.*)$/);
      if (m) {
        const q = m[1].trim();
        const a = m[2].trim();
        if (q && a) res.push({ q, a });
      }
    }
    return res;
  }

  // fallback
  return [];
}

// ---- Chuẩn hoá: cắt, lọc, dedupe, limit, order ----
function normalizeFaqs(
  items: FaqItem[],
  opts: { maxItems: number; maxQuestionLen: number }
): FaqItem[] {
  const out: FaqItem[] = [];

  const seen = new Set<string>();
  for (const it of items) {
    const q = String(it.q ?? "").trim().slice(0, opts.maxQuestionLen);
    const a = String(it.a ?? "").trim();
    if (!q || !a) continue;

    const key = q.toLowerCase();
    if (seen.has(key)) continue; // dedupe theo câu hỏi
    seen.add(key);

    out.push({ q, a });
    if (out.length >= opts.maxItems) break;
  }

  return out.map((x, i) => ({ ...x, order: i }));
}

export default function FaqsEditor({
  value,                 // JSON string từ formData.FaqsJson
  onChange,              // (json: string) => void
  maxItems = 12,
  maxQuestionLen = 512,
}: {
  value?: string;
  onChange: (json: string) => void;
  maxItems?: number;
  maxQuestionLen?: number;
}) {
  const [items, setItems] = useState<FaqItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Khu nhập nhanh JSON/text
  const [quickInput, setQuickInput] = useState("");

  // parse JSON -> state khi prop value đổi
  useEffect(() => {
    try {
      const parsed: FaqItem[] = value ? JSON.parse(value) : [];
      setItems(
        (parsed ?? [])
          .map((x, i) => ({ q: x.q || "", a: x.a || "", order: x.order ?? i }))
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      );
      setError(null);
    } catch {
      setItems([]);
      // Không báo lỗi to — có thể đang gõ dở
    }
  }, [value]);

  // validation cơ bản
  const canAdd = items.length < maxItems;
  const isValid = useMemo(() => {
    if (items.length > maxItems) return false;
    for (const it of items) {
      if (!it.q?.trim() || !it.a?.trim()) return false;
      if ((it.q?.length ?? 0) > maxQuestionLen) return false;
    }
    return true;
  }, [items, maxItems, maxQuestionLen]);

  // sync state -> JSON ra parent
  const sync = (next: FaqItem[]) => {
    setItems(next);
    setError(null);
    try {
      const payload = next.map((x, i) => ({ q: x.q.trim(), a: x.a.trim(), order: i }));
      onChange(JSON.stringify(payload));
    } catch (e: any) {
      setError(e?.message ?? "Invalid JSON");
    }
  };

  // Quick import: nhận JSON/array/lines -> chuẩn hoá -> sync
  const quickImport = () => {
    try {
      const jsonCandidate = tryParseJson(quickInput);
      const raw = jsonCandidate ?? quickInput; // nếu không parse JSON được, xem như text
      const extracted = extractFaqsFromAny(raw);
      const normalized = normalizeFaqs(extracted, {
        maxItems,
        maxQuestionLen,
      });
      if (!normalized.length) {
        setError("Không phát hiện Q/A hợp lệ trong nội dung nhập.");
        return;
      }
      sync(normalized);
      setQuickInput("");
    } catch (e: any) {
      setError(e?.message ?? "Không thể nhập nhanh nội dung này.");
    }
  };

  const addItem = () =>
    canAdd && sync([...items, { q: "", a: "", order: items.length }]);

  const removeItem = (idx: number) =>
    sync(items.filter((_, i) => i !== idx).map((x, i) => ({ ...x, order: i })));

  const moveUp = (idx: number) =>
    idx > 0 && sync(move(items, idx, idx - 1).map((x, i) => ({ ...x, order: i })));

  const moveDown = (idx: number) =>
    idx < items.length - 1 && sync(move(items, idx, idx + 1).map((x, i) => ({ ...x, order: i })));

  const updateQ = (idx: number, q: string) =>
    sync(items.map((x, i) => (i === idx ? { ...x, q: q.slice(0, maxQuestionLen) } : x)));

  const updateA = (idx: number, a: string) =>
    sync(items.map((x, i) => (i === idx ? { ...x, a } : x)));

  const copyJson = async () => {
    try {
      const json = JSON.stringify(items.map((x, i) => ({ q: x.q, a: x.a, order: i })));
      await navigator.clipboard.writeText(json);
    } catch { }
  };

  return (
    <div className="rounded-xl border bg-white/70 p-3 space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold">FAQs</h3>
          <p className="text-xs text-gray-500">
            Gợi ý: 3–8 Q/A là đẹp cho SEO. Câu hỏi ≤ {maxQuestionLen} ký tự.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={copyJson}
            className="rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50"
          >
            Copy JSON
          </button>
          <button
            type="button"
            onClick={addItem}
            disabled={!canAdd}
            className="rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50 disabled:opacity-50"
          >
            + Thêm Q/A
          </button>
        </div>
      </div>

      {/* Quick Import box */}
      <div className="rounded-lg border p-3 bg-white/60 space-y-2">
        <label className="block text-xs text-gray-600">
          Dán nhanh JSON / danh sách (hỗ trợ: <code>[&#123;&#123;q,a&#125;&#125;]</code>, <code>[[q,a]]</code>, dòng kiểu <code>Q:…</code> / <code>A:…</code> hoặc <code>question - answer</code>)
        </label>

        <textarea
          value={quickInput}
          onChange={(e) => setQuickInput(e.target.value)}
          placeholder={`Ví dụ:
[
  {"q":"Google Books API là gì?","a":"Là API truy cập dữ liệu sách..."},
  {"q":"Có miễn phí không?","a":"Có."}
]

Hoặc:
Q: Google Books API là gì?
A: Là API truy cập dữ liệu sách...
Q: Có miễn phí không?
A: Có.`}
          className="w-full rounded-md border px-3 py-2 min-h-[120px] text-sm"
        />
        <div className="flex gap-2">
          <button
            type="button"
            onClick={quickImport}
            className="rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50"
          >
            Nhập nhanh & Chuẩn hoá
          </button>
          <button
            type="button"
            onClick={() => setQuickInput("")}
            className="rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50"
          >
            Xoá ô nhập
          </button>
        </div>
        <p className="text-[11px] text-gray-500">
          Tự động: cắt Question ≤ {maxQuestionLen}, bỏ rỗng, xoá trùng theo Question, giới hạn {maxItems} mục, set <code>order</code>.
        </p>
      </div>

      {error && <div className="text-sm text-red-600">{error}</div>}

      <ul className="space-y-2">
        {items.map((it, idx) => (
          <li key={idx} className="rounded-lg border p-3">
            <div className="flex gap-2 text-xs mb-2">
              <button
                type="button"
                onClick={() => moveUp(idx)}
                disabled={idx === 0}
                className="rounded border px-2 py-1 disabled:opacity-40"
              >
                ↑
              </button>
              <button
                type="button"
                onClick={() => moveDown(idx)}
                disabled={idx === items.length - 1}
                className="rounded border px-2 py-1 disabled:opacity-40"
              >
                ↓
              </button>
              <button
                type="button"
                onClick={() => removeItem(idx)}
                className="ml-auto rounded border px-2 py-1 text-red-600"
              >
                Xóa
              </button>
            </div>

            <label className="block text-xs text-gray-600">Question</label>
            <input
              value={it.q}
              onChange={(e) => updateQ(idx, e.target.value)}
              maxLength={maxQuestionLen}
              placeholder="Câu hỏi (≤ 512 ký tự)"
              className="w-full rounded-md border px-3 py-2 mb-2"
            />

            <label className="block text-xs text-gray-600">Answer</label>
            <textarea
              value={it.a}
              onChange={(e) => updateA(idx, e.target.value)}
              placeholder="Câu trả lời"
              className="w-full rounded-md border px-3 py-2 min-h-[96px]"
            />
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between text-xs text-gray-600">
        <span>{items.length}/{maxItems} Q/A</span>
        <span className={isValid ? "text-green-700" : "text-red-600"}>
          {isValid ? "Hợp lệ" : "Chưa hợp lệ (thiếu nội dung hoặc quá giới hạn)"}
        </span>
      </div>
    </div>
  );
}
