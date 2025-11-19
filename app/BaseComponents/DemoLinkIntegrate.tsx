import { memo } from "react";

const DemoLinkIntegrate = ({ lang }: { lang: string }) => {
    return (
        <section className="mb-12 rounded-2xl border border-stone-300/50 bg-gradient-to-br from-indigo-50 via-white to-slate-100 p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-semibold text-stone-800">
                        🎧 {lang === "vi" ? "Demo & Ví dụ API Trực Tiếp" : "Live API Demo & Examples"}
                    </h2>
                    <p className="mt-1 text-stone-600 leading-relaxed">
                        {lang === "vi" ? (
                            <>
                                Khám phá <strong>TTS For Free</strong> API — thử demo trực tiếp hoặc xem
                                các ví dụ mã sẵn có bằng nhiều ngôn ngữ.
                            </>
                        ) : (
                            <>
                                Explore the <strong>TTS For Free</strong> API — test the live demo or view
                                ready-to-use code samples in multiple languages.
                            </>
                        )}
                    </p>

                </div>
                <div className="flex flex-wrap gap-3">
                    <a
                        href={lang == 'vi' ? "/vi/profile" : "/en/profile"}
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-4 py-2 text-white font-medium shadow-lg hover:brightness-110 transition"
                    >
                        🔑 Register API Key
                    </a>
                    <a
                        href={lang == 'vi' ? "/examples/tts-demo.html" : "/examples/tts-demo-en.html"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl bg-indigo-600 px-4 py-2 text-white font-medium shadow hover:bg-indigo-700 transition"
                    >
                        🚀 HTML Demo Preview
                    </a>
                    <a
                        href="/examples/ttsforfree.js"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl bg-emerald-600 px-4 py-2 text-white font-medium shadow hover:bg-emerald-700 transition"
                    >
                        🟩 JavaScript
                    </a>
                    <a
                        href="/examples/ttsforfree.py"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl bg-sky-600 px-4 py-2 text-white font-medium shadow hover:bg-sky-700 transition"
                    >
                        🐍 Python (⬇️ Download)
                    </a>
                    <a
                        href="/examples/ttsforfree.php"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl bg-indigo-500 px-4 py-2 text-white font-medium shadow hover:bg-indigo-600 transition"
                    >
                        🐘 PHP (⬇️ Download)
                    </a>
                    <a
                        href="/examples/TtsForFree.cs"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl bg-stone-700 px-4 py-2 text-white font-medium shadow hover:bg-stone-800 transition"
                    >
                        🧩 C# (⬇️ Download)
                    </a>
                </div>
            </div>
        </section>
    )
}
export default memo(DemoLinkIntegrate);