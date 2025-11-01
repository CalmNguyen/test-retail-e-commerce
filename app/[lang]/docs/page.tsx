import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Developer Docs | TTS For Free",
    description:
        "Learn how to integrate the TTS For Free API — supporting 70+ languages and 1,500+ AI voices. Includes endpoints, authentication, webhooks, and SignalR realtime events.",
    openGraph: {
        title: "Developer Docs | TTS For Free",
        description:
            "Official developer documentation for TTS For Free — async API, SignalR realtime, and webhook integration.",
        url: "https://ttsforfree.com/docs",
        siteName: "TTS For Free",
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Developer Docs | TTS For Free",
        description:
            "Integrate the TTS For Free API with async jobs, webhooks, and SignalR realtime updates.",
    },
};
export default function DocsPage() {
    return (
        <main className="mx-auto max-w-5xl px-4 py-12 text-stone-900">
            {/* Header */}
            <header className="mb-10 text-center">
                <h1 className="text-4xl font-semibold tracking-tight">TTSForFree — Developer Documentation</h1>
                <p className="mt-3 text-stone-600">REST API • Webhooks • SignalR realtime • Rate limits • Best practices</p>
            </header>

            {/* Intro / CTA */}
            <section className="mb-12 rounded-2xl border border-stone-300/50 bg-stone-100 p-6">
                <h2 className="text-2xl font-medium">Overview</h2>
                <p className="mt-2 leading-relaxed">
                    TTSForFree provides a low-latency, asynchronous Text‑to‑Speech pipeline. Your app creates a job via REST,
                    we enqueue it (RabbitMQ), process with Python workers, and notify completion via SignalR or Webhooks. You can
                    also poll a status endpoint if you prefer.
                </p>
                <ul className="mt-4 list-disc space-y-1 pl-6 text-stone-700">
                    <li><strong>70+ languages</strong> • <strong>1,500+ voices</strong> (accents & styles)</li>
                    <li><strong>Async</strong> job model: 202 Accepted → realtime updates → downloadable audio</li>
                    <li>Formats: <code>mp3</code>, <code>wav</code> (more coming)</li>
                    <li>Free tier for personal usage; commercial/API plans available</li>
                </ul>
            </section>

            {/* TOC */}
            <nav aria-label="Table of contents" className="mb-12 rounded-2xl border border-stone-300/50 bg-white p-6">
                <h3 className="text-lg font-medium">Contents</h3>
                <ol className="mt-3 list-decimal space-y-1 pl-5 text-stone-700">
                    <li><a href="#auth" className="hover:underline">Authentication</a></li>
                    <li><a href="#voices" className="hover:underline">List Languages & Voices</a></li>
                    <li><a href="#generate" className="hover:underline">Create a TTS Job</a></li>
                    <li><a href="#status" className="hover:underline">Check Job Status</a></li>
                    <li><a href="#signalr" className="hover:underline">Realtime Updates (SignalR)</a></li>
                    <li><a href="#webhooks" className="hover:underline">Webhooks</a></li>
                    <li><a href="#rate" className="hover:underline">Rate Limits & Quotas</a></li>
                    <li><a href="#errors" className="hover:underline">Error Codes</a></li>
                    <li><a href="#best" className="hover:underline">Best Practices</a></li>
                    <li><a href="#terms" className="hover:underline">Licensing & Terms</a></li>
                </ol>
            </nav>

            {/* Auth */}
            <section id="auth" className="mb-14">
                <h2 className="text-2xl font-medium">Authentication</h2>
                <p className="mt-2 text-stone-700">Use an API key in the <code>X-API-Key</code> header. For browser-only integrations, prefer server-side proxying.</p>
                <pre className="mt-4 overflow-x-auto rounded-xl bg-stone-900 p-4 text-stone-100 text-sm"><code>{`curl -X GET https://ttsforfree.com/api/health \
  -H "X-API-Key: YOUR_API_KEY"`}</code></pre>
            </section>

            {/* Voices */}
            <section id="voices" className="mb-14">
                <h2 className="text-2xl font-medium">List Languages & Voices</h2>
                <p className="mt-2 text-stone-700">Retrieve supported languages and voices to power your selector UI.</p>
                <pre className="mt-4 overflow-x-auto rounded-xl bg-stone-900 p-4 text-stone-100 text-sm"><code>{`GET https://ttsforfree.com/api/voices

// Response (truncated)
{
  "languages": [
    { "code": "vi-VN", "name": "Vietnamese" },
    { "code": "en-US", "name": "English (US)" }
  ],
  "voices": [
    {
      "id": "vi-VN-Standard-B",
      "language": "vi-VN",
      "gender": "FEMALE",
      "style": null
    }
  ]
}`}</code></pre>
            </section>

            {/* Generate */}
            <section id="generate" className="mb-14">
                <h2 className="text-2xl font-medium">Create a TTS Job</h2>
                <p className="mt-2 text-stone-700">Submit text + voice params. The API is asynchronous and returns a <code>jobId</code> immediately.</p>
                <pre className="mt-4 overflow-x-auto rounded-xl bg-stone-900 p-4 text-stone-100 text-sm"><code>{`POST https://ttsforfree.com/api/tts/generate
Content-Type: application/json
X-API-Key: YOUR_API_KEY

{
  "text": "Xin chào thế giới!",
  "voice": "vi-VN-Standard-B",
  "rate": 1.0,
  "pitch": 0.0,
  "format": "mp3",
  "callbackUrl": "https://your.app/webhooks/tts" // optional
}

// 202 Accepted
{
  "jobId": "01JD6A7...",
  "status": "queued",
  "hash": "sha256(text|voice|rate|pitch)",
  "estimatedSeconds": 2
}`}</code></pre>

                <h3 className="mt-6 text-lg font-medium">JavaScript (fetch)</h3>
                <pre className="mt-2 overflow-x-auto rounded-xl bg-stone-900 p-4 text-stone-100 text-sm"><code>{`const res = await fetch('https://ttsforfree.com/api/tts/generate', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-API-Key': process.env.TTS_API_KEY
  },
  body: JSON.stringify({ text, voice: 'vi-VN-Standard-B', rate: 1.0, pitch: 0.0, format: 'mp3' })
});
const data = await res.json(); // { jobId }
`}</code></pre>

                <h3 className="mt-6 text-lg font-medium">Python (requests)</h3>
                <pre className="mt-2 overflow-x-auto rounded-xl bg-stone-900 p-4 text-stone-100 text-sm"><code>{`import requests
r = requests.post('https://ttsforfree.com/api/tts/generate',
  headers={'X-API-Key': 'YOUR_API_KEY'},
  json={'text': 'Xin chào', 'voice': 'vi-VN-Standard-B', 'format': 'mp3'})
print(r.status_code, r.json())
`}</code></pre>
            </section>

            {/* Status */}
            <section id="status" className="mb-14">
                <h2 className="text-2xl font-medium">Check Job Status</h2>
                <p className="mt-2 text-stone-700">Poll for completion (or use SignalR/Webhooks below).</p>
                <pre className="mt-4 overflow-x-auto rounded-xl bg-stone-900 p-4 text-stone-100 text-sm"><code>{`GET https://ttsforfree.com/api/tts/status/{jobId}

// 200 OK
{
  "jobId": "01JD6A7...",
  "status": "succeeded", // queued | processing | succeeded | failed
  "audioUrl": "https://cdn.ttsforfree.com/a/01/01JD6A7.mp3",
  "durationSec": 2.3,
  "reusedFromCache": true
}`}</code></pre>
            </section>

            {/* SignalR */}
            <section id="signalr" className="mb-14">
                <h2 className="text-2xl font-medium">Realtime Updates (SignalR)</h2>
                <p className="mt-2 text-stone-700">Subscribe to job updates from the SignalR hub. You will receive events like <code>jobQueued</code>, <code>jobProgress</code>, <code>jobCompleted</code>, <code>jobFailed</code>.</p>
                <pre className="mt-4 overflow-x-auto rounded-xl bg-stone-900 p-4 text-stone-100 text-sm"><code>{`import * as signalR from '@microsoft/signalr';
const conn = new signalR.HubConnectionBuilder()
  .withUrl('https://ttsforfree.com/hubs/tts', { accessTokenFactory: () => 'YOUR_JWT_OR_API_TOKEN' })
  .withAutomaticReconnect()
  .build();
await conn.start();
conn.on('jobCompleted', (payload) => {
  console.log('done', payload.audioUrl);
});
`}</code></pre>
            </section>

            {/* Webhooks */}
            <section id="webhooks" className="mb-14">
                <h2 className="text-2xl font-medium">Webhooks</h2>
                <p className="mt-2 text-stone-700">Optionally supply <code>callbackUrl</code> on job creation. We <code>POST</code> a signed payload when the job finishes.</p>
                <pre className="mt-4 overflow-x-auto rounded-xl bg-stone-900 p-4 text-stone-100 text-sm"><code>{`POST https://your.app/webhooks/tts
Content-Type: application/json
X-TTS-Signature: sha256=...  // HMAC of body using your webhook secret

{
  "jobId": "01JD6A7...",
  "status": "succeeded",
  "audioUrl": "https://cdn.ttsforfree.com/a/01/01JD6A7.mp3",
  "hash": "...",
  "timestamp": 1730_000_000
}`}</code></pre>
                <p className="mt-3 text-stone-700">Verify the signature server-side, then acknowledge with <code>200 OK</code>.</p>
            </section>

            {/* Rate limits */}
            <section id="rate" className="mb-14">
                <h2 className="text-2xl font-medium">Rate Limits & Quotas</h2>
                <ul className="mt-2 list-disc space-y-1 pl-6 text-stone-700">
                    <li>Default: <strong>2,000 characters/request</strong>, <strong>30 requests/day</strong> (free tier)</li>
                    <li>Burst protection: token bucket, 60 req / 5 min per IP</li>
                    <li>Contact us for higher limits / commercial usage</li>
                </ul>
            </section>

            {/* Errors */}
            <section id="errors" className="mb-14">
                <h2 className="text-2xl font-medium">Error Codes</h2>
                <pre className="mt-4 overflow-x-auto rounded-xl bg-stone-900 p-4 text-stone-100 text-sm"><code>{`400 Bad Request    // missing text or invalid params
401 Unauthorized    // missing/invalid API key
403 Forbidden       // over quota, or action not allowed
404 Not Found       // jobId not found
409 Conflict        // duplicate job (idempotency violation)
429 Too Many       // rate limited
500 Server Error    // transient issue, retry with backoff
`}</code></pre>
            </section>

            {/* Best practices */}
            <section id="best" className="mb-14">
                <h2 className="text-2xl font-medium">Best Practices</h2>
                <ul className="mt-2 list-disc space-y-1 pl-6 text-stone-700">
                    <li>Deduplicate by <code>hash = sha256(text|voice|rate|pitch)</code> to benefit from cache hits.</li>
                    <li>Use Webhooks or SignalR for realtime UX; avoid tight polling loops.</li>
                    <li>Implement exponential backoff on 429/5xx.</li>
                    <li>Split very long text into scenes/paragraphs to improve throughput.</li>
                </ul>
            </section>

            {/* Terms */}
            <section id="terms" className="mb-16 rounded-2xl border border-stone-300/50 bg-stone-50 p-6">
                <h2 className="text-2xl font-medium">Licensing & Terms</h2>
                <p className="mt-2 text-stone-700">
                    Free tier is for personal/non-commercial usage. Commercial usage and API redistribution require a
                    separate license. See Terms of Service and Privacy Policy for details, or contact
                    <a href="mailto:thai00436@gmail.com" className="ml-1 underline">thai00436@gmail.com</a>.
                </p>
            </section>

            {/* Footer note */}
        </main>
    );
}
