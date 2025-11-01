import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | TTS For Free",
  description:
    "Read the Terms of Service for TTS For Free. Learn about account responsibilities, content usage, and limitations.",
  openGraph: {
    title: "Terms of Service | TTS For Free",
    description:
      "Understand the rules and guidelines for using TTS For Free services, including account responsibilities, content usage, and liability limitations.",
    url: "https://ttsforfree.com/terms",
    siteName: "TTS For Free",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service | TTS For Free",
    description:
      "Check out the Terms of Service for TTS For Free, covering account usage, content rights, and limitations of liability.",
  },
};

export default function TermsPage() {
  return (
    <main className="max-w-3xl mx-auto p-6 text-black">
      <h1 className="text-3xl font-bold mb-4">Terms of Service</h1>
      <p className="mb-4">Last Updated: October 17, 2025</p>

      <section className="mb-4">
        <h2 className="text-2xl font-semibold mb-2">1. Acceptance of Terms</h2>
        <p>
          By using our website and services, you agree to comply with and be bound by these Terms of Service. If you do not agree, please do not use our website.
        </p>
      </section>

      <section className="mb-4">
        <h2 className="text-2xl font-semibold mb-2">2. Use of Services</h2>
        <p>
          You may use our services for lawful purposes only. You are responsible for any content you upload or generate.
        </p>
      </section>

      <section className="mb-4">
        <h2 className="text-2xl font-semibold mb-2">3. Account Responsibilities</h2>
        <p>
          If you create an account, you are responsible for maintaining the security of your account and password. You agree to notify us immediately of any unauthorized use.
        </p>
      </section>

      <section className="mb-4">
        <h2 className="text-2xl font-semibold mb-2">4. Content and Intellectual Property</h2>
        <p>
          All content on the website, including text, images, and code, is owned by us or our licensors. You may not reproduce or redistribute our content without permission.
        </p>
      </section>

      <section className="mb-4">
        <h2 className="text-2xl font-semibold mb-2">5. Limitation of Liability</h2>
        <p>
          We provide services "as is" and are not responsible for any damages resulting from use of our website.
        </p>
      </section>

      <section className="mb-4">
        <h2 className="text-2xl font-semibold mb-2">6. Changes to Terms</h2>
        <p>
          We may update these Terms from time to time. Continued use of the service constitutes acceptance of the changes.
        </p>
      </section>

      <section className="mb-4">
        <h2 className="text-2xl font-semibold mb-2">7. Contact Us</h2>
        <p>
          For questions about these Terms, please contact us at{" "}
          <a href="thai00436@gmail.com" className="text-blue-600 underline hover:text-blue-800">
            thai00436@gmail.com
          </a>.
        </p>
      </section>
    </main>
  );
}
