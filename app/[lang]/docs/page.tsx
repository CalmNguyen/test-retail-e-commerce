import { Locale } from "@/app/lib/i18n";
import { buildMetadata, I18nMetaInput, Lang } from "@/app/lib/meta-i18n";
import { ParamsLanguage } from "@/app/model/base.model";
import { Metadata } from "next";

const docsMeta: I18nMetaInput = {
    path: "/docs/",

    title: {
        en: "Developer Docs | TTS For Free",
        vi: "Tài Liệu Dành Cho Developer | TTS For Free",
    },

    description: {
        en: "Official API documentation for TTS For Free — 70+ languages, 1,500+ AI voices. Learn endpoints, authentication, webhooks, and SignalR realtime events.",
        vi: "Tài liệu API chính thức của TTS For Free — hỗ trợ 70+ ngôn ngữ và 1,500+ giọng AI. Bao gồm endpoints, authentication, webhook và SignalR realtime.",
    },

    keywords: {
        en: [
            "tts api documentation",
            "developer docs",
            "text to speech api",
            "ai voice generator api",
            "webhook tts",
            "signalr realtime",
            "tts for free api",
        ],
        vi: [
            "tài liệu tts api",
            "api chuyển văn bản thành giọng nói",
            "tài liệu nhà phát triển",
            "giọng nói AI api",
            "webhook tts",
            "signalr realtime",
            "tts for free api",
        ],
    },

    ogTitle: {
        en: "Developer Docs | TTS For Free",
        vi: "Tài Liệu Dành Cho Developer | TTS For Free",
    },

    ogDescription: {
        en: "Explore the TTS For Free API — async jobs, SignalR realtime, and webhook integration.",
        vi: "Khám phá TTS For Free API — async jobs, SignalR realtime và tích hợp webhook.",
    },

    twitterTitle: {
        en: "Developer Docs | TTS For Free",
        vi: "Tài Liệu Dành Cho Developer | TTS For Free",
    },

    twitterDescription: {
        en: "Integrate the TTS For Free API with async jobs, webhooks, and realtime updates.",
        vi: "Tích hợp TTS For Free API với async jobs, webhook và cập nhật realtime.",
    },
};

export async function generateMetadata({ params }: { params: ParamsLanguage }) {
    const { lang } = await params;
    const current = lang && ["en", "vi"].includes(lang) ? lang : "en";
    return buildMetadata(docsMeta, current);
}
// (khuyến nghị) build SSG cho 2 locale
export function generateStaticParams() {
    return [{ lang: "en" }, { lang: "vi" }];
}
// --- Inline dictionary ------------------------------------------------------
const L: Record<Lang, any> = {
    en: {
        metaTitle: "TTSForFree — Developer Documentation",
        metaDescription:
            "Official developer docs for TTSForFree: authentication, voices, TTS jobs, status, SignalR realtime, webhooks, rate limits, error codes, and best practices.",

        headerTitle: "TTSForFree — Developer Documentation",
        headerSub: "REST API • Webhooks • SignalR realtime • Rate limits • Best practices",

        overview: {
            h2: "Overview",
            p1:
                "TTSForFree provides a low-latency, asynchronous Text‑to‑Speech pipeline. Your app creates a job via REST, we enqueue it (RabbitMQ), process with Python workers, and notify completion via SignalR or Webhooks. You can also poll a status endpoint if you prefer.",
            li1: "70+ languages • 1,500+ voices (accents & styles)",
            li2: "Async job model: 200 Success → realtime updates → downloadable audio",
            li3: "Formats: mp3, wav(more coming)",
            li4: "Free tier for personal usage; commercial/API plans available",
        },

        toc: {
            title: "Contents",
            auth: "Authentication",
            voices: "List Languages & Voices",
            generate: "Create a TTS Job",
            status: "Check Job Status",
            signalr: "POLLY TO GET STATUS JOB",
            webhooks: "Webhooks",
            rate: "Rate Limits & Quotas",
            errors: "Error Codes",
            best: "Best Practices",
            terms: "Licensing & Terms",
        },
        swagger: {
            h2: "OpenAPI Specification document",
            p: "View data fields, request and response data structures",
            link: `https://api.ttsforfree.com/swagger/index.html`,
        },
        auth: {
            h2: "Authentication. Default header",
            p: "X-API-Key is required in every API's header",
            curl: `X-API-Key: "sjdsakdljllsakjdk"`,
        },

        getLanguage: {
            h2: "List Languages & Voices",
            p: "Retrieve supported languages",
            code: `curl -X GET https://api.ttsforfree.com/api/common/getListLanguage -H "X-API-Key: YOUR_API_KEY"

// Response (truncated)
{
  "Id": 1,
  "TotalRows": 74,
  "Message": null,
  "Data": [
    {
      "Id": 1,
      "Code": "af",
      "Name": "Afrikaans",
      "Description": null
    }
  ]
}`,
        },
        getVoices: {
            p: "Retrieve supported voice",
            code: `curl -X GET https://api.ttsforfree.com/api/common/getListVoice -H "X-API-Key: YOUR_API_KEY"

// Response (truncated)
{
  "Id": 1,
  "TotalRows": 1820,
  "Message": null,
  "Data": [
    {
      "VoiceName": "v1:YPj2X6j04RZcJdGzo-CC0GBpkJ985PD5X_VWU_nJkNzppGtbnxJL-dU_hglv",
      "LanguageCode": "en",
      "LanguageName": "English",
      "FreindlyName": "Brian Online (Natural) - English (United States)",
      "Gender": "Male",
      "CountryName": "United States",
      "VoicePersonalities": "Approachable, Casual, Sincere",
      "ReviewAudio": "/20251018/120c601e-d775-4c14-9bbf-7c7750de8945/120c601e-d775-4c14-9bbf-7c7750de8945.mp3",
      "TotalRequests": 701,
      "PercentInLang": 0,
      "IsAllow": true,
      "MustUpgrade": false
    }
  ]
}`,
        },
        getConfigs: {
            p: "Retrieve configs",
            code: `curl -X GET https://api.ttsforfree.com/api/common/GetConfigMaxLength -H "X-API-Key: YOUR_API_KEY"

// Response (truncated)
{
  "Id": 1,
  "TotalRows": 0,
  "Message": null,
  "Data": 5000
}`,
        },
        getFile: {
            h2: "Retrieve audio",
            p: "Retrieve audio if status return success",
            code: `GET https://api.ttsforfree.com/api/tts/StreamFile?filename=abc.mp3`,
        },
        generate: {
            h2: "Create a TTS Job",
            p: "Submit text + voice params. The API is asynchronous and returns a jobId immediately.",
            req: `curl --location 'https://api.ttsforfree.com/api/tts/createby' \
--header 'X-API-Key: YOUR_API_KEY' \
--header 'Content-Type: application/json' \
--data '{
    "Texts": "hello everybody",
    "Voice": "v1:YPj2X6j04RZcJdGzo-CC0GBpkJ985PD5X_VWU_nJkNzppGtbnxJL-dU_hglv",
    "Pitch": 0,
    "ConnectionId": "",
    "CallbackUrl":"" 
}'

// 200 Success
{
    "Id" : 1,
    "Message" : "Success (cache hit)",
    "Data" : "abc.mp3",
    "Status": "PENDING" //SUCCESS, ERROR 
}`,

        },

        status: {
            h2: "Check Job Status",
            p: "Poll for completion (or use SignalR/Webhooks below).",
            code: `curl -X GET https://api.ttsforfree.com/api/tts/status/{jobId} -H "X-API-Key: YOUR_API_KEY"

// 200 OK
{
    Id = 23,
    Status = "SUCCESS", //SUCCESS or ERROR
    Data = fileName, // abc123.mp3
    Message: ""
}`,
        },

        signalr: {
            h2: "Polly to get status job",
            p: "Call this api every 5s to check job status",
            code: `curl -X GET https://api.ttsforfree.com/api/tts/status/{jobId}

// 200 OK
{
    Id = 23,
    Status = "SUCCESS", //SUCCESS or ERROR
    Data = fileName, // abc123.mp3
    Message: ""
}`,
        },

        webhooks: {
            h2: "Webhooks",
            p: "Optionally supply callbackUrl on job creation. We POST a signed payload when the job finishes.",
            code: `POST https://your.app/webhooks/tts
Content-Type: application/json
X-TTS-Signature: sha256=...  // HMAC of body using your webhook secret

{
    Id = 23,
    Status = "SUCCESS", //SUCCESS or ERROR
    Data = fileName, // abc123.mp3
    Message: ""
}`,
            p2: "Verify the signature server-side, then acknowledge with 200 OK.",
        },

        rate: {
            h2: "Rate Limits & Quotas",
            li1: "Default: 2,000 characters/request, 30 requests/day (free tier)",
            li2: "Burst protection: token bucket, 60 req / 5 min per IP",
            li3: "Contact us for higher limits / commercial usage",
        },

        errors: {
            h2: "Error Codes",
            code: `400 Bad Request    // missing text or invalid params
401 Unauthorized    // missing/invalid API key
403 Forbidden       // over quota, or action not allowed
404 Not Found       // jobId not found
409 Conflict        // duplicate job (idempotency violation)
429 Too Many       // rate limited
500 Server Error    // transient issue, retry with backoff`,
        },

        best: {
            h2: "Best Practices",
            li1: "Deduplicate by hash = sha256(text|voice|rate|volumn|pitch) to benefit from cache hits.",
            li2: "Use Webhooks; avoid tight polling loops.",
            li3: "Implement exponential backoff on 429/5xx.",
            li4: "Split very long text into scenes/paragraphs to improve throughput.",
        },

        terms: {
            h2: "Licensing & Terms",
            p: "Free tier is for personal/non-commercial usage. Commercial usage and API redistribution require a separate license. See Terms of Service and Privacy Policy for details, or contact ",
            email: "thai00436@gmail.com",
        },
    },

    vi: {
        metaTitle: "TTSForFree — Tài liệu dành cho lập trình viên",
        metaDescription:
            "Tài liệu chính thức của TTSForFree: xác thực, danh sách ngôn ngữ/giọng, tạo job TTS, kiểm tra trạng thái, realtime SignalR, webhooks, giới hạn tốc độ, mã lỗi và best practices.",

        headerTitle: "TTSForFree — Tài liệu lập trình viên",
        headerSub: "REST API • Webhooks • SignalR realtime • Rate limits • Best practices",

        overview: {
            h2: "Tổng quan",
            p1:
                "TTSForFree cung cấp pipeline Text‑to‑Speech bất đồng bộ, độ trễ thấp. Ứng dụng của bạn tạo job qua REST, chúng tôi đưa vào hàng đợi (RabbitMQ), xử lý bằng Python worker và thông báo hoàn tất qua SignalR hoặc Webhooks. Bạn cũng có thể tự kiểm tra qua endpoint trạng thái.",
            li1: "70+ ngôn ngữ • 1.500+ giọng (accent & style)",
            li2: "Mô hình job async: 200 SUCCESS → cập nhật realtime → tải audio",
            li3: "Định dạng: mp3, wav(sẽ bổ sung)",
            li4: "Miễn phí cho mục đích cá nhân; có gói thương mại/API",
        },

        toc: {
            title: "Mục lục",
            auth: "Xác thực",
            voices: "Danh sách Ngôn ngữ & Giọng",
            generate: "Tạo job TTS",
            status: "Kiểm tra trạng thái job",
            signalr: "Cập nhật realtime (SignalR)",
            webhooks: "Webhooks",
            rate: "Giới hạn & hạn ngạch",
            errors: "Mã lỗi",
            best: "Thực hành tốt",
            terms: "Giấy phép & Điều khoản",
        },

        swagger: {
            h2: "Tài liệu đặc tả OpenAPI",
            p: "Xem các trường dữ liệu, cấu trúc dữ liệu request, response",
            link: `https://api.ttsforfree.com/swagger/index.html`,
        },
        auth: {
            h2: "Xác thực. Header mặc định",
            p: "X-API-Key là bắt buộc trong Header của mọi API",
            curl: `X-API-Key: "sjdsakdljllsakjdk"`,
        },

        getLanguage: {
            h2: "Danh sách Ngôn ngữ & Giọng",
            p: "Lấy danh sách ngôn ngữ",
            code: `curl -X GET https://api.ttsforfree.com/api/common/getListLanguage -H "X-API-Key: YOUR_API_KEY"

// Response (rút gọn)
{
  "Id": 1,
  "TotalRows": 74,
  "Message": null,
  "Data": [
    {
      "Id": 1,
      "Code": "af",
      "Name": "Afrikaans",
      "Description": null
    }
  ]
}`,
        },
        getVoices: {
            p: "Lấy danh sách giọng hỗ trợ",
            code: `curl -X GET https://api.ttsforfree.com/api/common/getListVoice -H "X-API-Key: YOUR_API_KEY"

// Response (truncated)
{
  "Id": 1,
  "TotalRows": 1820,
  "Message": null,
  "Data": [
    {
      "VoiceName": "v1:YPj2X6j04RZcJdGzo-CC0GBpkJ985PD5X_VWU_nJkNzppGtbnxJL-dU_hglv",
      "LanguageCode": "en",
      "LanguageName": "English",
      "FreindlyName": "Brian Online (Natural) - English (United States)",
      "Gender": "Male",
      "CountryName": "United States",
      "VoicePersonalities": "Approachable, Casual, Sincere",
      "ReviewAudio": "/20251018/120c601e-d775-4c14-9bbf-7c7750de8945/120c601e-d775-4c14-9bbf-7c7750de8945.mp3",
      "TotalRequests": 701,
      "PercentInLang": 0,
      "IsAllow": true,
      "MustUpgrade": false
    }
  ]
}`,
        },
        getConfigs: {
            p: "Lấy thông tin cấu hình",
            code: `curl -X GET https://api.ttsforfree.com/api/common/GetConfigMaxLength -H "X-API-Key: YOUR_API_KEY"

// Response (truncated)
{
  "Id": 1,
  "TotalRows": 0,
  "Message": null,
  "Data": 5000
}`,
        },
        getFile: {
            h2: "Lấy tệp âm thanh",
            p: "Lấy tệp âm thanh nếu trạng thái trả về thành công",
            code: `GET https://api.ttsforfree.com/api/tts/StreamFile?filename=abc.mp3`,
        },
        generate: {
            h2: "Tạo job TTS",
            p: "Gửi text + tham số giọng. API hoạt động bất đồng bộ và trả về jobId ngay.",
            req: `curl --location 'https://api.ttsforfree.com/api/tts/createby' \
--header 'X-API-Key: YOUR_API_KEY' \
--header 'Content-Type: application/json' \
--data '{
    "Texts": "hello everybody",
    "Voice": "v1:YPj2X6j04RZcJdGzo-CC0GBpkJ985PD5X_VWU_nJkNzppGtbnxJL-dU_hglv",
    "Pitch": 0,
    "ConnectionId": "",
    "CallbackUrl":"" 
}'

// 200 Success
{
    "Id" : 1,
    "Message" : "Success (cache hit)",
    "Data" : "abc.mp3",
    "Status": "PENDING" //SUCCESS, ERROR 
}`,
        },

        status: {
            h2: "Kiểm tra trạng thái job",
            p: "Có thể polling khi cần (hoặc dùng SignalR/Webhooks bên dưới).",
            code: `curl -X GET https://api.ttsforfree.com/api/tts/status/{jobId} -H "X-API-Key: YOUR_API_KEY"

// 200 OK
{
    Id = 23,
    Status = "SUCCESS", //SUCCESS or ERROR
    Data = fileName, // abc123.mp3
    Message: ""
}`,
        },
        signalr: {
            h2: "Polly để lấy trạng thái job",
            p: "Gọi API này mỗi 5s để kiểm tra trạng thái job",
            code: `curl -X https://api.ttsforfree.com/api/tts/status/{jobId}  -H "X-API-Key: YOUR_API_KEY"

// 200 OK
{
    Id = 23,
    Status = "SUCCESS", //SUCCESS or ERROR
    Data = fileName, // abc123.mp3
    Message: ""
}`,
        },

        webhooks: {
            h2: "Webhooks",
            p: "Có thể truyền callbackUrl khi tạo job. Hệ thống sẽ POST payload kèm chữ ký khi job hoàn tất.",
            code: `POST https://your.app/webhooks/tts
Content-Type: application/json
X-TTS-Signature: sha256=...  // HMAC của body với webhook secret của bạn

{
    Id = 23,
    Status = "SUCCESS", //SUCCESS or ERROR
    Data = fileName, // abc123.mp3
    Message: ""
}`,
            p2: "Hãy verify chữ ký phía server, rồi phản hồi 200 OK.",
        },

        rate: {
            h2: "Giới hạn & hạn ngạch",
            li1: "Mặc định: 2.000 ký tự/yêu cầu, 30 yêu cầu/ngày (free tier)",
            li2: "Bảo vệ burst: token bucket, 60 yêu cầu / 5 phút mỗi IP",
            li3: "Liên hệ để nâng hạn mức / mục đích thương mại",
        },

        errors: {
            h2: "Mã lỗi",
            code: `400 Bad Request    // thiếu text hoặc tham số không hợp lệ
401 Unauthorized    // thiếu/sai API key
403 Forbidden       // vượt hạn ngạch, hoặc hành động không được phép
404 Not Found       // không tìm thấy jobId
409 Conflict        // job trùng (vi phạm idempotency)
429 Too Many       // bị giới hạn tốc độ
500 Server Error    // lỗi tạm thời, hãy retry với backoff`,
        },

        best: {
            h2: "Thực hành tốt",
            li1: "Khử trùng lặp bằng hash = sha256(text|voice|rate|volumn|pitch) để tận dụng cache.",
            li2: "Ưu tiên Webhooks; tránh polling dày đặc.",
            li3: "Triển khai exponential backoff khi gặp 429/5xx.",
            li4: "Chia đoạn văn bản rất dài thành scene/paragraph để tăng thông lượng.",
        },

        terms: {
            h2: "Giấy phép & Điều khoản",
            p: "Gói miễn phí chỉ dành cho mục đích cá nhân/phi thương mại. Mục đích thương mại và phân phối lại API cần giấy phép riêng. Xem Điều khoản dịch vụ và Chính sách quyền riêng tư, hoặc liên hệ ",
            email: "thai00436@gmail.com",
        },
    },
};

// --- Page -------------------------------------------------------------------
export default async function DocsPage({ params }: { params: ParamsLanguage }) {
    const { lang } = await params;
    const t = L[lang];

    return (
        <main className="mx-auto max-w-5xl px-4 py-12 text-stone-900">
            {/* Header */}
            <header className="mb-10 text-center">
                <h1 className="text-4xl font-semibold tracking-tight">{t.headerTitle}</h1>
                <p className="mt-3 text-stone-600">{t.headerSub}</p>
            </header>
            <section className="mb-12 rounded-2xl border border-stone-300/50 bg-gradient-to-br from-indigo-50 via-white to-slate-100 p-6 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-semibold text-stone-800">🎧 Live API Demo & Examples</h2>
                        <p className="mt-1 text-stone-600 leading-relaxed">
                            Explore the <strong>TTS For Free</strong> API — test the live demo or view ready-to-use code samples in multiple languages.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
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

            {/* Intro / CTA */}
            <section className="mb-12 rounded-2xl border border-stone-300/50 bg-stone-100 p-6">
                <h2 className="text-2xl font-medium">{t.overview.h2}</h2>
                <p className="mt-2 leading-relaxed">{t.overview.p1}</p>
                <ul className="mt-4 list-disc space-y-1 pl-6 text-stone-700">
                    <li><strong>{t.overview.li1}</strong></li>
                    <li>{t.overview.li2}</li>
                    <li>{t.overview.li3}</li>
                    <li>{t.overview.li4}</li>
                </ul>
            </section>

            {/* TOC */}
            <nav aria-label={t.toc.title} className="mb-12 rounded-2xl border border-stone-300/50 bg-white p-6">
                <h3 className="text-lg font-medium">{t.toc.title}</h3>
                <ol className="mt-3 list-decimal space-y-1 pl-5 text-stone-700">
                    <li><a href="#auth" className="hover:underline">{t.toc.auth}</a></li>
                    <li><a href="#voices" className="hover:underline">{t.toc.voices}</a></li>
                    <li><a href="#generate" className="hover:underline">{t.toc.generate}</a></li>
                    <li><a href="#status" className="hover:underline">{t.toc.status}</a></li>
                    <li><a href="#signalr" className="hover:underline">{t.toc.signalr}</a></li>
                    <li><a href="#webhooks" className="hover:underline">{t.toc.webhooks}</a></li>
                    <li><a href="#rate" className="hover:underline">{t.toc.rate}</a></li>
                    <li><a href="#errors" className="hover:underline">{t.toc.errors}</a></li>
                    <li><a href="#best" className="hover:underline">{t.toc.best}</a></li>
                    <li><a href="#terms" className="hover:underline">{t.toc.terms}</a></li>
                </ol>
            </nav>
            <section id="swagger" className="mb-14">
                <h2 className="text-2xl font-medium">{t.swagger.h2}</h2>
                <p className="mt-2 text-stone-700">{t.swagger.p}</p>
                <pre className="mt-4 overflow-x-auto rounded-xl text-stone-900 text-sm">
                    <code>
                        <a
                            href={t.swagger.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 underline hover:text-blue-800"
                        >
                            {t.swagger.link}
                        </a>
                    </code>
                </pre>

            </section>

            {/* Auth */}
            <section id="auth" className="mb-14">
                <h2 className="text-2xl font-medium">{t.auth.h2}</h2>
                <p className="mt-2 text-stone-700">{t.auth.p}</p>
                <pre className="mt-4 overflow-x-auto rounded-xl bg-stone-900 p-4 text-stone-100 text-sm"><code>{t.auth.curl}</code></pre>
            </section>

            {/* Voices */}
            <section id="voices" className="mb-14">
                <h2 className="text-2xl font-medium">{t.getLanguage.h2}</h2>
                <p className="mt-2 text-stone-700">{t.getLanguage.p}</p>
                <pre className="mt-4 overflow-x-auto rounded-xl bg-stone-900 p-4 text-stone-100 text-sm"><code>{t.getLanguage.code}</code></pre>
                <p className="mt-2 text-stone-700">{t.getVoices.p}</p>
                <pre className="mt-4 overflow-x-auto rounded-xl bg-stone-900 p-4 text-stone-100 text-sm"><code>{t.getVoices.code}</code></pre>
                <p className="mt-2 text-stone-700">{t.getConfigs.p}</p>
                <pre className="mt-4 overflow-x-auto rounded-xl bg-stone-900 p-4 text-stone-100 text-sm"><code>{t.getConfigs.code}</code></pre>
            </section>
            <section id="generate" className="mb-14">
                <h2 className="text-2xl font-medium">{t.generate.h2}</h2>
                <p className="mt-2 text-stone-700">{t.generate.p}</p>
                <pre className="mt-4 overflow-x-auto rounded-xl bg-stone-900 p-4 text-stone-100 text-sm"><code>{t.generate.req}</code></pre>
            </section>
            <section id="getFile" className="mb-14">
                <h2 className="text-2xl font-medium">{t.getFile.h2}</h2>
                <p className="mt-2 text-stone-700">{t.getFile.p}</p>
                <pre className="mt-4 overflow-x-auto rounded-xl bg-stone-900 p-4 text-stone-100 text-sm"><code>{t.getFile.code}</code></pre>
            </section>
            {/* SignalR */}
            <section id="signalr" className="mb-14">
                <h2 className="text-2xl font-medium">{t.signalr.h2}</h2>
                <p className="mt-2 text-stone-700">{t.signalr.p}</p>
                <pre className="mt-4 overflow-x-auto rounded-xl bg-stone-900 p-4 text-stone-100 text-sm"><code>{t.signalr.code}</code></pre>
            </section>

            {/* Webhooks */}
            <section id="webhooks" className="mb-14">
                <h2 className="text-2xl font-medium">{t.webhooks.h2}</h2>
                <p className="mt-2 text-stone-700">{t.webhooks.p}</p>
                <pre className="mt-4 overflow-x-auto rounded-xl bg-stone-900 p-4 text-stone-100 text-sm"><code>{t.webhooks.code}</code></pre>
                <p className="mt-3 text-stone-700">{t.webhooks.p2}</p>
            </section>

            {/* Rate limits */}
            <section id="rate" className="mb-14">
                <h2 className="text-2xl font-medium">{t.rate.h2}</h2>
                <ul className="mt-2 list-disc space-y-1 pl-6 text-stone-700">
                    <li>{t.rate.li1}</li>
                    <li>{t.rate.li2}</li>
                    <li>{t.rate.li3}</li>
                </ul>
            </section>

            {/* Errors */}
            <section id="errors" className="mb-14">
                <h2 className="text-2xl font-medium">{t.errors.h2}</h2>
                <pre className="mt-4 overflow-x-auto rounded-xl bg-stone-900 p-4 text-stone-100 text-sm"><code>{t.errors.code}</code></pre>
            </section>

            {/* Best practices */}
            <section id="best" className="mb-14">
                <h2 className="text-2xl font-medium">{t.best.h2}</h2>
                <ul className="mt-2 list-disc space-y-1 pl-6 text-stone-700">
                    <li>{t.best.li1}</li>
                    <li>{t.best.li2}</li>
                    <li>{t.best.li3}</li>
                    <li>{t.best.li4}</li>
                </ul>
            </section>

            {/* Terms */}
            <section id="terms" className="mb-16 rounded-2xl border border-stone-300/50 bg-stone-50 p-6">
                <h2 className="text-2xl font-medium">{t.terms.h2}</h2>
                <p className="mt-2 text-stone-700">
                    {t.terms.p}
                    <a href="mailto:thai00436@gmail.com" className="ml-1 underline">{t.terms.email}</a>.
                </p>
            </section>
        </main>
    );
}