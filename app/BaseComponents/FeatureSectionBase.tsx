// app/components/sections/FeatureSection.tsx
import FaqJsonLd from "./seo/FaqJsonLd";
import { FeatureGrid } from "./FeatureGrid";
import { FAQList } from "./faq/FAQList";
import { Feature, FaqItem } from "@/app/model/base.model";
import { ReactNode } from "react";
import React from "react";

type Props = {
  title: string;
  subtitle?: ReactNode;
  features: Feature[];
  faq?: FaqItem[];
  withJsonLd?: boolean;   // chỉ nên render 1 lần trên mỗi page
  jsonLdId?: string;      // phòng trùng id khi nhiều section
};

function FeatureSection ({
  title,
  subtitle,
  features,
  faq,
  withJsonLd = true,
  jsonLdId,
}: Props) {
  return (
    <>
      {withJsonLd && faq?.length ? <FaqJsonLd id={jsonLdId ?? "ld-faq"} items={faq} /> : null}

      {/* Hero */}
      <section className="mb-24 text-center">
        <h1 className="mb-6 text-4xl font-[510] text-stone-950">{title}</h1>
        {subtitle ? (
          <p className="mx-auto max-w-[680px] text-lg text-stone-950">{subtitle}</p>
        ) : null}
      </section>

      {/* Features */}
      <FeatureGrid features={features} />

      {/* FAQ */}
      {faq?.length ? <FAQList items={faq} /> : null}
    </>
  );
}
export default React.memo(FeatureSection)