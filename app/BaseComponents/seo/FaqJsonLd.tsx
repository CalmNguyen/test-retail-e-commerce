// app/components/seo/FaqJsonLd.tsx
import Script from "next/script";
import { FaqItem } from "@/app/model/base.model";

export default function FaqJsonLd({ items, id = "ld-faq" }: { items: FaqItem[]; id?: string }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
  return (
    <Script id={id} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
  );
}
