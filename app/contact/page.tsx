import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | TTS For Free",
  description:
    "Have questions or feedback about TTS For Free? Contact us via email or donate to support the project.",
  openGraph: {
    title: "Contact Us | TTS For Free",
    description:
      "Get in touch with TTS For Free for support, inquiries, or collaboration opportunities.",
    url: "https://ttsforfree.com/contact",
    siteName: "TTS For Free",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | TTS For Free",
    description:
      "Reach out to TTS For Free with your questions, feedback, or donation inquiries.",
  },
};

export default function ContactPage() {
  return (
    <main className="max-w-3xl mx-auto p-6 text-gray-800">
      <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
      <p className="mb-4">
        If you have any questions, concerns, or requests regarding our{" "}
        <a
          href="/privacy-policy"
          className="text-blue-600 underline hover:text-blue-800"
        >
          Privacy Policy
        </a>{" "}
        or the way we handle your personal information, please feel free to
        reach out to us.
      </p>

      <div className="space-y-3 mb-6">
        <p>
          <strong>Email:</strong>{" "}
          <a
            href="mailto:thai00436@gmail.com"
            className="text-blue-600 underline hover:text-blue-800"
          >
            thai00436@gmail.com
          </a>
        </p>
        <p>
          <strong>Donate (MB Bank):</strong> 2803200100436 – Nguyễn Trọng Thái
        </p>
        <p>
          <strong>PayPal:</strong>{" "}
          <a
            href="mailto:itngheoreviewtruyen@gmail.com"
            className="text-blue-600 underline hover:text-blue-800"
          >
            itngheoreviewtruyen@gmail.com
          </a>
        </p>
      </div>

      <p>
        We appreciate your interest in <strong>TTS For Free</strong> and will do
        our best to respond to your inquiry as quickly as possible.
      </p>
    </main>
  );
}
