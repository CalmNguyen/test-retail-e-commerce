"use client";
import React from "react";

interface SliderControlProps {
  label: string;
  unit?: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  silentLabel?: string;
}

export default function SliderControl({
  label,
  unit,
  value,
  min,
  max,
  step,
  onChange,
  silentLabel
}: SliderControlProps) {
  const handleStep = (delta: number) => {
    const newValue = Math.min(Math.max(value + delta, min), max);
    onChange(newValue);
  };

  return (
    <label className="text-sm text-neutral-400 flex flex-col gap-1">
      <div className="flex justify-between items-center">
        <div>
          <span>{label}: </span>
          <span>{value}</span>
          {unit && <span> {unit}</span>}
          {silentLabel && value === -100 && <span>{silentLabel}</span>}
        </div>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => handleStep(-step)}
            className="px-2 py-1 rounded bg-neutral-200 hover:bg-neutral-300"
          >
            –
          </button>
          <button
            type="button"
            onClick={() => handleStep(step)}
            className="px-2 py-1 rounded bg-neutral-200 hover:bg-neutral-300"
          >
            +
          </button>
        </div>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-amber-500"
      />
    </label>
  );
}
