import React from "react";
import { StepsGuideProps } from "../model/guide.model";

export default React.memo(function StepsGuide({
  model,
  className = "",
  titleAs = "h2",
}: StepsGuideProps) {
  const { title, subtitle, steps, tip } = model;
  const Heading = titleAs;

  return (
    <section className={`w-full ${className}`}>
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <Heading className="text-2xl sm:text-3xl font-semibold text-stone-950">
            {title}
          </Heading>

          {subtitle && (
            <p className="mt-2 text-stone-600 max-w-2xl mx-auto">{subtitle}</p>
          )}
        </div>

        {/* Steps */}
        <ol className="relative space-y-4">
          {steps.map((step, idx) => (
            <li
              key={idx}
              className="group relative flex items-start gap-4 rounded-2xl border border-stone-200 bg-white/70 p-4 shadow-sm backdrop-blur transition hover:shadow-md"
            >
              {/* Number Badge */}
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-stone-300 bg-white text-base font-semibold text-stone-800">
                {idx + 1}
              </div>

              {/* Content */}
              <div className="min-w-0">
                <h3 className="text-stone-900 font-medium leading-6">{step.title}</h3>
                {step.description && (
                  <p className="mt-1 text-[15px] leading-relaxed text-stone-600">
                    {step.description}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>

        {/* Optional Tip */}
        {tip && (
          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
            <p className="text-sm">{tip}</p>
          </div>
        )}
      </div>
    </section>
  );
});