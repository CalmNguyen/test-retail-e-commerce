import { Lang } from "@/app/lib/meta-i18n";
import { useCallback } from "react";

interface ImageDropzoneProps {
  onFiles: (files: File[]) => void;
  disabled?: boolean;
  lang: Lang;
}
type Dict = Record<
  Lang,
  {
    hint: string;
    formats: string;
  }
>;

const dict: Dict = {
  en: {
    hint: "Drag & drop an image here, or click to select a file",
    formats: "Supported formats: JPG, PNG, WEBP…",
  },
  vi: {
    hint: "Kéo & thả ảnh vào đây, hoặc bấm để chọn tệp",
    formats: "Định dạng hỗ trợ: JPG, PNG, WEBP…",
  },
};

const ImageDropzone: React.FC<ImageDropzoneProps> = ({ onFiles, disabled, lang }) => {
  const d = dict[lang]
  const toImageFiles = (files: File[]) =>
    files.filter((f) => f.type.startsWith("image/"));

  const handleDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (disabled) return;

    const dt = event.dataTransfer;
    const picked: File[] = [];

    // Ưu tiên items để kéo từ thư mục (nếu browser hỗ trợ)
    if (dt.items && dt.items.length) {
      for (let i = 0; i < dt.items.length; i++) {
        const item = dt.items[i];
        if (item.kind === "file") {
          const file = item.getAsFile();
          if (file) picked.push(file);
        }
      }
    } else {
      // Fallback
      for (let i = 0; i < dt.files.length; i++) {
        picked.push(dt.files[i]);
      }
    }

    onFiles(toImageFiles(picked));
  }, [onFiles, disabled]);

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "copy";
  };

  const handleClick = () => {
    if (disabled) return;

    const input = document.createElement("input");
    input.type = "file";
    input.multiple = true;
    input.accept = "image/*";

    input.onchange = (e: Event) => {
      const target = e.currentTarget as HTMLInputElement | null;
      const files = Array.from(target?.files ?? []);
      onFiles(toImageFiles(files));
      // dọn dẹp
      input.value = "";
      input.remove();
    };

    // thêm vào DOM để Safari không choke
    document.body.appendChild(input);
    input.click();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={[
        "border-2 border-dashed rounded-xl p-6 text-center transition",
        disabled
          ? "opacity-50 cursor-not-allowed"
          : "cursor-pointer hover:bg-gray-50"
      ].join(" ")}
      aria-disabled={disabled}
    >
      <p className="text-sm text-gray-600">
        {d.hint}
      </p>
      <p className="text-xs text-gray-400 mt-1">
        {d.formats}
      </p>

    </div>
  );
};

export default ImageDropzone;
