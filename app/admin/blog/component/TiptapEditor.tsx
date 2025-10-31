"use client";

import React, { useEffect, useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import { lowlight } from "@/app/lib/lowlight";
import "highlight.js/styles/github.css";
import { Maximize2, Minimize2 } from "lucide-react";

interface EditorProps {
  content: string;
  setContent: (value: string) => void;
}

export default function TiptapEditor({ content, setContent }: EditorProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const editor = useEditor({
    // ✅ Tránh SSR hydration mismatch
    immediatelyRender: false,           // <-- quan trọng
    content: "",                        // <-- khởi tạo rỗng
    extensions: [
      StarterKit.configure({ codeBlock: false }),
      CodeBlockLowlight.configure({ lowlight }),
    ],
    onUpdate({ editor }) {
      setContent(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class:
          "prose max-w-none focus:outline-none min-h-[200px] dark:prose-invert",
      },
    },
  });

  // Sau khi mount, set nội dung thật vào editor (không gây mismatch)
  useEffect(() => {
    if (editor && content != null) {
      editor.commands.setContent(content, { emitUpdate: false });
    }
  }, [editor]); // chỉ làm 1 lần khi editor sẵn sàng

  if (!editor) return null;

  return (
    <div
      className={`relative bg-white border border-gray-300 rounded-md transition-all duration-300 ${
        isFullscreen
          ? "fixed inset-0 z-50 flex flex-col p-4 bg-white shadow-lg"
          : "p-4"
      }`}
    >
      {/* Fullscreen toggle */}
      <button
        type="button"
        onClick={() => setIsFullscreen(!isFullscreen)}
        className="absolute top-3 right-3 p-2 rounded-md bg-gray-100 hover:bg-gray-200"
        title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
      >
        {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
      </button>

      {/* Toolbar cơ bản */}
      <div className="flex gap-2 mb-3 flex-wrap text-sm">
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={editor.isActive("bold") ? "font-bold text-blue-600" : ""}
          type="button"
        >
          B
        </button>
        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={editor.isActive("italic") ? "italic text-blue-600" : ""}
          type="button"
        >
          I
        </button>
        <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={editor.isActive("bulletList") ? "text-blue-600" : ""}
          type="button"
        >
          • List
        </button>
        <button
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={editor.isActive("orderedList") ? "text-blue-600" : ""}
          type="button"
        >
          1. List
        </button>
        <button
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          className={editor.isActive("codeBlock") ? "text-blue-600" : ""}
          type="button"
        >
          {"</>"}
        </button>
      </div>

      {/* Vùng soạn thảo */}
      <div
        className={`border rounded-md p-3 overflow-y-auto ${
          isFullscreen ? "h-[calc(100vh-160px)]" : "h-[350px]"
        }`}
      >
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
