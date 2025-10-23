import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Information Security | TTS For Free",
  description:
    "TTS For Free takes your data security seriously. Learn how we protect user data with HTTPS encryption, secure cloud storage, and regular audits.",
  openGraph: {
    title: "Information Security | TTS For Free",
    description:
      "Discover how TTS For Free protects your personal data using encryption, access control, and secure infrastructure.",
    url: "https://ttsforfree.com/information-security",
    siteName: "TTS For Free",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Information Security | TTS For Free",
    description:
      "Your data is safe with TTS For Free. We apply modern encryption and strict access controls to ensure privacy and protection.",
  },
};

export default function InformationSecurityPage() {
  return (
    <main className="max-w-3xl mx-auto p-6 text-gray-800">
      <h1 className="text-3xl font-bold mb-4">Information Security</h1>
      <p className="mb-4">
        At <strong>TTS For Free</strong>, we take your data security seriously.
        To protect your personal information, we implement a combination of
        technical, administrative, and physical safeguards, including but not
        limited to:
      </p>

      <ul className="list-disc ml-6 mb-4 space-y-2">
        <li>
          HTTPS encryption for all data transmissions between your device and
          our servers.
        </li>
        <li>
          Restricting access to personal data to authorized personnel only.
        </li>
        <li>Regular security audits and vulnerability assessments.</li>
        <li>
          Storing data in secure environments using trusted cloud infrastructure
          providers.
        </li>
      </ul>

      <p className="mb-4">
        Despite our best efforts, no method of transmission over the Internet or
        electronic storage is completely secure. Therefore, we cannot guarantee
        absolute security. However, we are committed to responding promptly to
        any data breach or threat and taking all necessary actions to protect
        user information.
      </p>

      <p>
        If you believe your interaction with our service is no longer secure,
        please contact us immediately at{" "}
        <a
          href="mailto:thai00436@gmail.com"
          className="text-blue-600 underline"
        >
          thai00436@gmail.com
        </a>
        .
      </p>
    </main>
  );
}
