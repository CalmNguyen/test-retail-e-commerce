// app/components/features/FeatureGrid.tsx
import FeatureCard from "@/app/BaseComponents/FeatureCard";
import { Feature } from "@/app/model/base.model";

export function FeatureGrid({ features }: { features: Feature[] }) {
  return (
    <div className="grid gap-8 mb-16 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {features.map((f, i) => (
        <FeatureCard key={i} title={f.title} description={f.description} />
      ))}
    </div>
  );
}
