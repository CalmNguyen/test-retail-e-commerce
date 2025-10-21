import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers | TTS For Free",
  description:
    "Join TTS For Free — a technology-driven team dedicated to making content more engaging and accessible through advanced Text-to-Speech (TTS) technology.",
  openGraph: {
    title: "Careers | TTS For Free",
    description:
      "Be part of our mission to improve accessibility and user experience through voice technology. Explore opportunities to grow with TTS For Free.",
    url: "https://ttsforfree.com/careers",
    siteName: "TTS For Free",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers | TTS For Free",
    description:
      "Join the TTS For Free team and help us make text-to-speech technology more accessible to everyone.",
  },
};

export default function CareersPage() {
  return (
    <main className="max-w-3xl mx-auto p-6 text-black">
      <h1 className="text-3xl font-bold mb-4">Careers</h1>

      <p className="mb-4">
        We are a technology-focused team passionate about enhancing
        accessibility and user experience through voice technology. Our mission
        is to make content more engaging and inclusive by providing an
        easy-to-use, high-quality Text-to-Speech (TTS) service.
      </p>

      <p className="mb-4">
        Whether you're a student, content creator, or business professional, our
        platform helps transform written text into natural-sounding speech—
        quickly and efficiently. We believe in simplicity, privacy, and
        performance.
      </p>

      <p className="mb-4">
        At <strong>TTS For Free</strong>, we value creativity, collaboration,
        and a shared passion for technology that makes a real difference. We're
        always open to connecting with developers, designers, and creators who
        share our vision.
      </p>

      <p>
        If you’re interested in working with us or contributing to our mission,
        please contact us at{" "}
        <a
          href="mailto:thai00436@gmail.com"
          className="text-blue-600 underline hover:text-blue-800"
        >
          thai00436@gmail.com
        </a>
        .
      </p>
    </main>
  );
}
