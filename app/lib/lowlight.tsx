// app/lib/lowlight.ts
// Tạo instance lowlight theo ESM API mới của "lowlight"

import { createLowlight, common } from "lowlight";

// (Tuỳ chọn) đăng ký thêm ngôn ngữ cụ thể nếu muốn đảm bảo có mặt
import js from "highlight.js/lib/languages/javascript";
import ts from "highlight.js/lib/languages/typescript";
import xml from "highlight.js/lib/languages/xml";
import json from "highlight.js/lib/languages/json";

// Instance dùng bộ "common" (nhẹ, đủ dùng cho blog tech)
export const lowlight = createLowlight(common);

// Đăng ký/override thêm ngôn ngữ
lowlight.register("javascript", js);
lowlight.register("typescript", ts);
lowlight.register("html", xml);
lowlight.register("json", json);
