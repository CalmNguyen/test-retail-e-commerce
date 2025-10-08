"use client";
import React from 'react';

interface FlightSearchControlsProps {
  selectedAirport: string;
  airports: string[];
  onAirportChange: (airport: string) => void;
  onDateChange: (date: string) => void;
  onSearch: () => void;
}

export const FlightSearchControls: React.FC<FlightSearchControlsProps> = ({
  selectedAirport,
  airports,
  onAirportChange,
  onDateChange,
  onSearch
}) => {
  return (
    <section className="px-8 py-6 bg-white border-b border-solid border-b-zinc-200">
      <div className="flex flex-wrap gap-4 items-center">
        <div className="relative">
          <select
            className="px-4 py-3 text-sm font-medium bg-white rounded-lg border border-gray-300 border-solid cursor-pointer min-w-[180px]"
            value={selectedAirport}
            onChange={(event) => onAirportChange(event.target.value)}
          >
            {airports?.map((airport) => (
              <option key={airport} value={airport}>
                {airport}
              </option>
            ))}
          </select>
        </div>
        <div className="flex gap-2 items-center">
          <div className="flex gap-2 items-center px-4 py-3 bg-white rounded-lg border border-gray-300 border-solid cursor-pointer">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="#656d76">
              <path d="M4.75 0a.75.75 0 0 1 .75.75V2h5V.75a.75.75 0 0 1 1.5 0V2h1.25c.966 0 1.75.784 1.75 1.75v10.5A1.75 1.75 0 0 1 13.25 16H2.75A1.75 1.75 0 0 1 1 14.25V3.75C1 2.784 1.784 2 2.75 2H4V.75A.75.75 0 0 1 4.75 0Z" />
            </svg>
            <input
              type="date"
              defaultValue="2025-10-07"
              className="text-sm font-medium bg-transparent border-[none]"
              onChange={(event) => onDateChange(event.target.value)}
            />
          </div>
        </div>
        <button
          className="flex gap-2 items-center px-6 py-3 text-sm font-semibold text-white bg-blue-600 rounded-lg cursor-pointer border-[none]"
          onClick={onSearch}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M10.68 11.74a6 6 0 0 1-7.922-8.982 6 6 0 0 1 8.982 7.922l3.04 3.04a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215ZM11.5 7a4.499 4.499 0 1 0-8.997 0A4.499 4.499 0 0 0 11.5 7Z" />
          </svg>
          Tìm kiếm
        </button>
      </div>
    </section>
  );
};
