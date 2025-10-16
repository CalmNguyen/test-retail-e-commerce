import React from "react";

export const metadata = {
  title: "About Us | TTS For Free",
  description:
    "Learn more about TTS For Free — a technology-driven platform dedicated to making text-to-speech simple, accessible, and high-quality for everyone.",
};

export default function AboutUsPage() {
  return (
    <main className="min-h-screen bg-white text-gray-800 px-6 py-16 md:px-20 lg:px-40">
      <section className="max-w-3xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-6 text-gray-900">About Us</h1>
        <p className="text-lg leading-relaxed mb-6">
          We are a technology-driven team passionate about improving accessibility and
          user experience through advanced voice technology.
        </p>
        <p className="text-lg leading-relaxed mb-6">
          Our mission is to make digital content more engaging and inclusive by offering
          a high-quality, easy-to-use Text-to-Speech (TTS) platform.
        </p>
        <p className="text-lg leading-relaxed mb-6">
          Whether you're a student, content creator, or business professional, our
          service helps you transform written text into natural, expressive speech —
          instantly and efficiently.
        </p>
        <p className="text-lg leading-relaxed">
          We believe in simplicity, privacy, and performance. That’s why our system is
          built to be intuitive, secure, and accessible across all devices.
        </p>
      </section>
    </main>
  );
}