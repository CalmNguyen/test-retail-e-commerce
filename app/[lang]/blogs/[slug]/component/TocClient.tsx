// "use client";

// import { useState } from "react";
// import type { TocItem } from "./buildToc";

// export default function TocClient({ toc }: { toc: TocItem[] }) {
//   const [isOpen, setIsOpen] = useState(true);

//   const handleClickItem = (
//     e: React.MouseEvent<HTMLAnchorElement>,
//     id: string
//   ) => {
//     e.preventDefault();

//     const target = document.getElementById(id);
//     if (target) {
//       const offset = 80; // nếu có header fixed thì chỉnh lại
//       const y =
//         target.getBoundingClientRect().top + window.scrollY - offset;

//       window.scrollTo({
//         top: y,
//         behavior: "smooth",
//       });

//       window.history.replaceState(null, "", `#${id}`);
//     }

//     setIsOpen(false);
//   };

//   if (!toc.length) return null;

//   return (
//     <nav className="mb-6 bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm">
//       <button
//         type="button"
//         className="w-full flex items-center justify-between text-left font-semibold mb-1"
//         onClick={() => setIsOpen((v) => !v)}
//       >
//         <span>📑 Mục lục</span>
//         <span className="text-xs text-slate-500">
//           {toc.length} mục • {isOpen ? "Thu gọn ▲" : "Mở rộng ▼"}
//         </span>
//       </button>

//       {isOpen && (
//         <ul className="mt-2 space-y-1 max-h-[50vh] overflow-auto pr-1">
//           {toc.map((item) => (
//             <li
//               key={item.id}
//               className={
//                 item.level === 2
//                   ? "ml-0"
//                   : "ml-4 text-xs border-l border-slate-200 pl-2"
//               }
//             >
//               <a
//                 href={`#${item.id}`}
//                 onClick={(e) => handleClickItem(e, item.id)}
//                 className="block py-0.5 hover:underline text-slate-700"
//               >
//                 {item.text}
//               </a>
//             </li>
//           ))}
//         </ul>
//       )}
//     </nav>
//   );
// }
