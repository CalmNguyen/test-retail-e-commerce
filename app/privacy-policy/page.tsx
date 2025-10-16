import React from "react";

export const metadata = {
  title: "Privacy Policy | TTS For Free",
  description:
    "Read our Privacy Policy to understand how TTS For Free collects, uses, and protects your personal information while using our Text-to-Speech service.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-white text-gray-800 px-6 py-16 md:px-20 lg:px-40">
      <section className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-6 text-gray-900 text-center">
          Privacy Policy
        </h1>
        <p className="text-sm text-gray-500 mb-10 text-center">
          Last updated: October 2025
        </p>

        <article className="space-y-6 text-lg leading-relaxed">
          <div>
            <h2 className="font-semibold mb-2">1. Introduction</h2>
            <p>
              We are committed to protecting your privacy and personal
              information when you use our Text-to-Speech (TTS) service. This
              Privacy Policy explains how we collect, use, and protect your
              data.
            </p>
          </div>

          <div>
            <h2 className="font-semibold mb-2">2. Information We Collect</h2>
            <ul className="list-disc ml-6">
              <li>
                <strong>User input:</strong> When you use our service, we may
                collect the text you provide for speech conversion.
              </li>
              <li>
                <strong>Automatic data:</strong> We may collect technical
                details such as your IP address, browser type, device
                information, and access times to improve performance and
                reliability.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold mb-2">3. How We Use Your Information</h2>
            <ul className="list-disc ml-6">
              <li>To provide and operate the Text-to-Speech conversion service.</li>
              <li>To analyze and improve service quality and performance.</li>
              <li>To ensure platform security and prevent misuse or fraud.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold mb-2">4. Sharing of Information</h2>
            <p>
              We do not sell, rent, or share your personal information with
              third parties unless required by law or with your explicit
              consent.
            </p>
          </div>

          <div>
            <h2 className="font-semibold mb-2">5. Information Security</h2>
            <p>
              We apply appropriate technical and administrative safeguards to
              protect your information from unauthorized access, loss, or
              alteration.
            </p>
          </div>

          <div>
            <h2 className="font-semibold mb-2">
              6. Cookies and Tracking Technologies
            </h2>
            <p>
              Our website may use cookies to enhance your browsing experience
              and analyze site traffic. You can manage or disable cookies in
              your browser settings.
            </p>
          </div>

          <div>
            <h2 className="font-semibold mb-2">7. Your Rights</h2>
            <p>
              You have the right to request access, correction, or deletion of
              the personal information you have provided to us.
            </p>
          </div>

          <div>
            <h2 className="font-semibold mb-2">8. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Updates will
              be posted on this page and become effective immediately upon
              publication.
            </p>
          </div>

          <div>
            <h2 className="font-semibold mb-2">9. Contact Us</h2>
            <p>
              If you have any questions or concerns regarding this Privacy
              Policy, please contact us at:
            </p>
            <p className="font-medium mt-2">📧 thai00436@gmail.com</p>
          </div>
        </article>
      </section>
    </main>
  );
}