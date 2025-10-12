// "use client";
// import ReactQuill from "react-quill-new";
// import "react-quill-new/dist/quill.snow.css";

// interface EditorProps {
//     content: string;
//     setContent: (value: string) => void;
// }
// export default function Editor({ content, setContent }: EditorProps) {
//     return (
//         <div className="">
//             {/* <ReactQuill
//         theme="snow"
//         value={content}
//         onChange={setContent}
//         modules={{
//           toolbar: [
//             ["bold", "italic", "underline", "strike"],
//             [{ header: [1, 2, 3, false] }],
//             [{ list: "ordered" }, { list: "bullet" }],
//             ["link", "image"],
//             ["clean"],
//           ],
//         }}
//       /> */}
//             <ReactQuill
//                 theme="snow"
//                 value={content}
//                 onChange={setContent}
//                 modules={{
//                     toolbar: [
//                         [{ header: [1, 2, 3, 4, 5, 6, false] }],
//                         ["bold", "italic", "underline", "strike", "blockquote", "code", "code-block"],
//                         [{ list: "ordered" }, { list: "bullet" }, { indent: "-1" }, { indent: "+1" }],
//                         [{ color: [] }, { background: [] }],
//                         [{ align: [] }],
//                         ["link", "image", "video", "formula"],
//                         ["clean"],
//                     ],
//                 }}
//             />
//             {/* <pre>{content}</pre> */}
//         </div>
//     );
// }
// "use client";

// import React, { useState } from "react";
// import ReactQuill from "react-quill-new";
// import "react-quill-new/dist/quill.snow.css";
// import { Maximize2, Minimize2 } from "lucide-react";

// interface EditorProps {
//   content: string;
//   setContent: (value: string) => void;
// }

// export default function Editor({ content, setContent }: EditorProps) {
//   const [isFullscreen, setIsFullscreen] = useState(false);

//   return (
//     <div
//       className={`relative bg-white border border-gray-300 rounded-md transition-all duration-300 ${
//         isFullscreen
//           ? "fixed inset-0 z-50 flex flex-col p-4 bg-white shadow-lg"
//           : "p-4"
//       }`}
//     >
//       {/* 🔘 Nút phóng to / thu nhỏ */}
//       <button
//         type="button"
//         onClick={() => setIsFullscreen(!isFullscreen)}
//         className="absolute top-3 right-3 p-2 rounded-md bg-gray-100 hover:bg-gray-200"
//         title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
//       >
//         {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
//       </button>

//       {/* 📝 Editor */}
//       <ReactQuill
//         theme="snow"
//         value={content}
//         onChange={setContent}
//         className={`${
//           isFullscreen ? "h-[calc(100vh-120px)]" : "h-[350px]"
//         } flex-1`}
//         modules={{
//           toolbar: [
//             [{ header: [1, 2, 3, 4, 5, 6, false] }],
//             [
//               "bold",
//               "italic",
//               "underline",
//               "strike",
//               "blockquote",
//               "code",
//               "code-block",
//             ],
//             [
//               { list: "ordered" },
//               { list: "bullet" },
//               { indent: "-1" },
//               { indent: "+1" },
//             ],
//             [{ color: [] }, { background: [] }],
//             [{ align: [] }],
//             ["link", "image", "video", "formula"],
//             ["clean"],
//           ],
//         }}
//       />
//     </div>
//   );
// }
"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";
import { Maximize2, Minimize2 } from "lucide-react";

// ✅ import động để tránh SSR lỗi "document is not defined"
const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

interface EditorProps {
  content: string;
  setContent: (value: string) => void;
}

export default function Editor({ content, setContent }: EditorProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  return (
    <div
      className={`relative bg-white border border-gray-300 rounded-md transition-all duration-300 ${
        isFullscreen
          ? "fixed inset-0 z-50 flex flex-col p-4 bg-white shadow-lg"
          : "p-4"
      }`}
    >
      <button
        type="button"
        onClick={() => setIsFullscreen(!isFullscreen)}
        className="absolute top-3 right-3 p-2 rounded-md bg-gray-100 hover:bg-gray-200"
        title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
      >
        {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
      </button>

      <ReactQuill
        theme="snow"
        value={content}
        onChange={setContent}
        className={`${
          isFullscreen ? "h-[calc(100vh-120px)]" : "h-[350px]"
        } flex-1`}
        modules={{
          toolbar: [
            [{ header: [1, 2, 3, 4, 5, 6, false] }],
            [
              "bold",
              "italic",
              "underline",
              "strike",
              "blockquote",
              "code",
              "code-block",
            ],
            [
              { list: "ordered" },
              { list: "bullet" },
              { indent: "-1" },
              { indent: "+1" },
            ],
            [{ color: [] }, { background: [] }],
            [{ align: [] }],
            ["link", "image", "video", "formula"],
            ["clean"],
          ],
        }}
      />
    </div>
  );
}
