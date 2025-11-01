import { FaqItem, Feature } from "../../model/base.model";

export const ocrFeatures: Feature[] = [
  {
    title: "Batch Upload",
    description:
      "Drag & drop multiple images at once. Fast parallel processing with progress tracking.",
  },
  {
    title: "English & Vietnamese Support",
    description:
      "High-accuracy OCR for both English and Vietnamese text, even in mixed-language images.",
  },
  {
    title: "Export as TXT or ZIP",
    description:
      "Download each result as a .txt file or export all recognized text in a single ZIP package.",
  },
  {
    title: "Free to Use",
    description:
      "No registration required. Perfect for basic personal and educational use.",
  },
  {
    title: "Privacy-Focused",
    description:
      "Your files are processed securely and only stored long enough to complete the conversion.",
  },
  {
    title: "Better Accuracy Tips",
    description:
      "Use clear, high-contrast images with straight text. Avoid blur, noise, or distortion.",
  },
];

export const ocrFaq: FaqItem[] = [
  {
    q: "What is Image to Text (OCR)?",
    a: "OCR (Optical Character Recognition) converts text inside images into editable and searchable text. Upload a picture or screenshot to extract the content instantly.",
  },
  {
    q: "Is the OCR service free?",
    a: "Yes. You can use it for free without creating an account.",
  },
  {
    q: "Which image formats are supported?",
    a: "We support JPG, PNG, and WEBP. You can upload multiple files at the same time.",
  },
  {
    q: "Does it support Vietnamese and English text?",
    a: "Yes. Our OCR engine recognizes both English and Vietnamese with high accuracy.",
  },
  {
    q: "Can I download all results at once?",
    a: "Yes. You can download individual .txt files or export everything in a single ZIP.",
  },
  {
    q: "How can I improve OCR accuracy?",
    a: "Use clear, high-resolution images with straight and non-blurred text. Good contrast helps too.",
  },
  {
    q: "Is my data private?",
    a: "Your images are processed securely and only retained temporarily for conversion. See our Privacy Policy for details.",
  },
];
