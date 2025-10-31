"use client";

import React, { useEffect, useMemo, useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Heading from "@tiptap/extension-heading";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";
import {TextStyle} from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import Highlight from "@tiptap/extension-highlight";
import HorizontalRule from "@tiptap/extension-horizontal-rule";
import Image from "@tiptap/extension-image";
import YouTube from "@tiptap/extension-youtube";
import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import { lowlight } from "@/app/lib/lowlight";
import "highlight.js/styles/github.css";
import "katex/dist/katex.min.css";
import { Maximize2, Minimize2, Undo2, Redo2, Link2, ImageIcon, YoutubeIcon } from "lucide-react";

interface EditorProps {
  content: string;
  setContent: (value: string) => void;
}

export default function TiptapFullEditor({ content, setContent }: EditorProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const extensions = useMemo(
    () => [
      StarterKit.configure({ codeBlock: false }),
      Heading.configure({ levels: [1, 2, 3, 4, 5, 6] }),
      Underline,
      Link.configure({ openOnClick: false }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      TextStyle,
      Color,
      Highlight,
      HorizontalRule,
      Image.configure({ allowBase64: true }),
      YouTube.configure({
        controls: true,
        nocookie: true,
      }),
      CodeBlockLowlight.configure({ lowlight }),
    ],
    []
  );

  const editor = useEditor({
    immediatelyRender: false,
    content: "",
    extensions,
    onUpdate({ editor }) {
      setContent(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class:
          "focus:outline-none min-h-[220px] leading-7 text-stone-900 dark:text-stone-100",
      },
    },
  });

  useEffect(() => {
    if (editor && content != null) {
      if (editor.getHTML() !== (content || "<p></p>")) {
        editor.commands.setContent(content || "<p></p>", { emitUpdate: false });
      }
    }
  }, [editor]);

  if (!editor) return null;

  // Helper actions
  const setLink = () => {
    const prev = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("Enter URL", prev || "https://");
    if (url === null) return;
    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
    } else {
      editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
    }
  };

  const addImage = () => {
    const url = window.prompt("Image URL");
    if (url) editor.chain().focus().setImage({ src: url }).run();
  };

  const addYouTube = () => {
    const url = window.prompt("YouTube Video URL");
    if (url) editor.commands.setYoutubeVideo({ src: url });
  };

  const setHeading = (level: 0 | 1 | 2 | 3 | 4 | 5 | 6) => {
    if (level === 0) editor.chain().focus().setParagraph().run();
    else editor.chain().focus().toggleHeading({ level }).run();
  };

  return (
    <div
      className={`relative bg-white border border-gray-300 rounded-md transition-all duration-300 ${
        isFullscreen
          ? "fixed inset-0 z-50 flex flex-col p-4 bg-white shadow-lg"
          : "p-4"
      }`}
    >
      {/* Fullscreen */}
      <button
        type="button"
        onClick={() => setIsFullscreen(!isFullscreen)}
        className="absolute top-3 right-3 p-2 rounded-md bg-gray-100 hover:bg-gray-200"
        title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
      >
        {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
      </button>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2 mb-3 text-sm">
        {/* Undo / Redo */}
        <button onClick={() => editor.chain().focus().undo().run()} className="px-2 py-1 border rounded hover:bg-gray-50">
          <Undo2 size={16} />
        </button>
        <button onClick={() => editor.chain().focus().redo().run()} className="px-2 py-1 border rounded hover:bg-gray-50">
          <Redo2 size={16} />
        </button>

        {/* Heading */}
        <select className="px-2 py-1 border rounded" onChange={(e) => setHeading(Number(e.target.value) as any)}>
          <option value="0">Paragraph</option>
          {[1,2,3,4,5,6].map((l) => (
            <option key={l} value={l}>H{l}</option>
          ))}
        </select>

        {/* Styles */}
        {[
  { cmd: "bold", label: "Bold", action: () => editor.chain().focus().toggleBold().run() },
  { cmd: "italic", label: "Italic", action: () => editor.chain().focus().toggleItalic().run() },
  { cmd: "underline", label: "Underline", action: () => editor.chain().focus().toggleUnderline().run() },
  { cmd: "strike", label: "Strike", action: () => editor.chain().focus().toggleStrike().run() },
  { cmd: "highlight", label: "Highlight", action: () => editor.chain().focus().toggleHighlight().run() },
].map(({ cmd, label, action }) => (
  <button
    key={cmd}
    onClick={action}
    className={`px-2 py-1 border rounded hover:bg-gray-50 ${
      editor.isActive(cmd) ? "bg-blue-50 border-blue-300" : ""
    }`}
    type="button"
  >
    {label}
  </button>
))}


        {/* Lists */}
        <button onClick={() => editor.chain().focus().toggleBulletList().run()} className="px-2 py-1 border rounded">
          • List
        </button>
        <button onClick={() => editor.chain().focus().toggleOrderedList().run()} className="px-2 py-1 border rounded">
          1. List
        </button>

        {/* Align */}
        {["left", "center", "right"].map((pos) => (
          <button
            key={pos}
            onClick={() => editor.chain().focus().setTextAlign(pos).run()}
            className={`px-2 py-1 border rounded hover:bg-gray-50 ${
              editor.isActive({ textAlign: pos }) ? "bg-blue-50 border-blue-300" : ""
            }`}
          >
            {pos}
          </button>
        ))}

        {/* Colors */}
        <input type="color" className="w-8 h-8 border rounded" onChange={(e) => editor.chain().focus().setColor(e.target.value).run()} />
        <input type="color" className="w-8 h-8 border rounded" onChange={(e) => editor.chain().focus().setHighlight({ color: e.target.value }).run()} />

        {/* Link / Image / YouTube / HR / Code */}
        <button onClick={setLink} className="px-2 py-1 border rounded"><Link2 size={16} className="inline-block mr-1" />Link</button>
        <button onClick={addImage} className="px-2 py-1 border rounded"><ImageIcon size={16} className="inline-block mr-1" />Image</button>
        <button onClick={addYouTube} className="px-2 py-1 border rounded"><YoutubeIcon size={16} className="inline-block mr-1" />YouTube</button>
        <button onClick={() => editor.chain().focus().setHorizontalRule().run()} className="px-2 py-1 border rounded">HR</button>
        <button onClick={() => editor.chain().focus().toggleCodeBlock().run()} className="px-2 py-1 border rounded">{"</>"}</button>

        {/* Clear */}
        <button onClick={() => editor.chain().focus().unsetAllMarks().clearNodes().run()} className="px-2 py-1 border rounded">Clear</button>
      </div>

      {/* Editor */}
      <div className={`border rounded-md p-3 overflow-y-auto ${isFullscreen ? "h-[calc(100vh-160px)]" : "h-[380px]"}`}>
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
