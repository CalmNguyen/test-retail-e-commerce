// app/components/faq/FAQList.tsx
import { FaqItem } from "@/app/model/base.model";

export function FAQList({ items }: { items: FaqItem[] }) {
  return (
    <section className="mt-12 mb-24 max-w-6xl mx-auto px-4 text-stone-950">
      <h2 className="text-2xl font-[510] mb-6 text-center">Frequently Asked Questions</h2>
      <div className="space-y-6">
        {items.map((it) => (
          <div key={it.q}>
            <p className="font-[600]">Q: {it.q}</p>
            <p className="text-sm text-neutral-600 mt-1">A: {it.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}