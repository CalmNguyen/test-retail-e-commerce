"use client";
import React from 'react';
import { Flight } from '../../../model/flight.model';

interface FlightTableProps {
  flights: Flight[];
  onFlightClick: (flight: Flight) => void;
}

export const FlightTable: React.FC<FlightTableProps> = ({
  flights,
  onFlightClick
}) => {
  return (
    <section className="overflow-hidden mx-8 mt-0 mb-8 bg-white rounded-lg border border-solid border-zinc-200">
      <header className="grid px-6 py-4 text-sm font-semibold tracking-wide text-white uppercase bg-blue-600 grid-cols-[100px_120px_120px_200px_200px_120px_120px]">
        <div>Kế hoạch</div>
        <div>Dự kiến</div>
        <div>Đến từ</div>
        <div>Chuyến bay</div>
        <div>Nhà ga</div>
        <div>Băng chuyền</div>
        <div>Ghi chú</div>
      </header>
      <div>
        {flights?.map((flight, index) => (
          <article
            className="grid px-6 py-4 cursor-pointer grid-cols-[100px_120px_120px_200px_200px_120px_120px]"
            key={flight.id}
            onClick={() => onFlightClick(flight)}
            style={{
              borderBottom:
                index < flights.length - 1 ? "1px solid #f6f8fa" : "none",
            }}
          >
            <div className="text-sm font-medium">{flight.time}</div>
            <div className="text-sm text-gray-500">{flight.time}</div>
            <div className="text-sm font-semibold">{flight.destination}</div>
            <div className="flex gap-2 items-center">
              <div
                className="flex justify-center items-center w-5 h-5 text-xs text-white rounded font-[bold]"
                style={{
                  backgroundColor: flight.airlineColor,
                }}
              >
                {flight.airline.charAt(0)}
              </div>
              <span className="text-sm font-semibold">{flight.flight}</span>
            </div>
            <div className="text-sm text-gray-500">{flight.airline}</div>
            <div className="text-sm text-gray-500">-</div>
            <div className="text-sm text-gray-500">-</div>
          </article>
        ))}
      </div>
    </section>
  );
};
