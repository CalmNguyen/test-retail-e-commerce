"use client";
import React from 'react';
import { FlightDetails } from '../../../model/flight.model';

interface FlightModalProps {
  isOpen: boolean;
  flightDetails: FlightDetails | null;
  onClose: () => void;
}

export const FlightModal: React.FC<FlightModalProps> = ({
  isOpen,
  flightDetails,
  onClose
}) => {
  if (!isOpen || !flightDetails) return null;

  return (
    <div
      className="flex fixed inset-0 justify-center items-center p-8 bg-black bg-opacity-50 z-[1000]"
      style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
      onClick={onClose}
    >
      <div
        className="overflow-auto p-8 w-full bg-white rounded-xl shadow-xl max-h-[80vh] max-w-[600px]"
        onClick={(event) => event.stopPropagation()}
        // open
      >
        <header className="flex justify-between items-center mb-6">
          <h2 className="m-0 text-xl font-semibold">
            Chi tiết chuyến bay {flightDetails.flightNumber}
          </h2>
          <button
            className="text-xl text-gray-500 bg-transparent cursor-pointer border-[none]"
            onClick={onClose}
          >
            ×
          </button>
        </header>
        <div className="flex flex-col gap-6">
          <section>
            <h3 className="mb-3 text-base font-semibold text-blue-600">
              Điểm đi (Origin)
            </h3>
            <div className="flex flex-col gap-2">
              <div className="flex gap-2 items-center">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="#0969da"
                >
                  <path d="M8 0C5.2 0 3 2.2 3 5c0 4.8 5 11 5 11s5-6.2 5-11c0-2.8-2.2-5-5-5zm0 7.5c-1.4 0-2.5-1.1-2.5-2.5S6.6 2.5 8 2.5s2.5 1.1 2.5 2.5S9.4 7.5 8 7.5z" />
                </svg>
                <span className="text-sm font-medium">
                  {flightDetails.origin.airport}
                </span>
              </div>
              <div className="ml-6 text-sm text-gray-500">
                Giờ dự kiến: {flightDetails.origin.estimatedTime}
              </div>
              <div className="ml-6 text-sm text-gray-500">
                Giờ thực tế: {flightDetails.origin.actualTime}
              </div>
              <div className="flex gap-1 items-center ml-6">
                <span className="text-sm text-red-600">📍</span>
                <span className="text-sm text-gray-500">
                  Terminal: {flightDetails.origin.terminal}
                </span>
              </div>
              <div className="flex gap-1 items-center ml-6">
                <span className="text-sm text-red-600">📍</span>
                <span className="text-sm text-gray-500">
                  Gate: {flightDetails.origin.gate}
                </span>
              </div>
              <div className="flex gap-1 items-center ml-6">
                <span className="text-sm text-blue-600">💼</span>
                <span className="text-sm text-gray-500">
                  Baggage: {flightDetails.origin.baggage}
                </span>
              </div>
            </div>
          </section>
          <section>
            <h3 className="mb-3 text-base font-semibold text-blue-600">
              Điểm đến (Destination)
            </h3>
            <div className="flex flex-col gap-2">
              <div className="flex gap-2 items-center">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="#0969da"
                >
                  <path d="M8 0C5.2 0 3 2.2 3 5c0 4.8 5 11 5 11s5-6.2 5-11c0-2.8-2.2-5-5-5zm0 7.5c-1.4 0-2.5-1.1-2.5-2.5S6.6 2.5 8 2.5s2.5 1.1 2.5 2.5S9.4 7.5 8 7.5z" />
                </svg>
                <span className="text-sm font-medium">
                  {flightDetails.destination.airport}
                </span>
              </div>
              <div className="ml-6 text-sm text-gray-500">
                Giờ dự kiến: {flightDetails.destination.estimatedTime}
              </div>
              <div className="ml-6 text-sm text-gray-500">
                Giờ thực tế: {flightDetails.destination.actualTime}
              </div>
              <div className="flex gap-1 items-center ml-6">
                <span className="text-sm text-red-600">📍</span>
                <span className="text-sm text-gray-500">
                  Terminal: {flightDetails.destination.terminal}
                </span>
              </div>
              <div className="flex gap-1 items-center ml-6">
                <span className="text-sm text-red-600">📍</span>
                <span className="text-sm text-gray-500">
                  Gate: {flightDetails.destination.gate}
                </span>
              </div>
              <div className="flex gap-1 items-center ml-6">
                <span className="text-sm text-blue-600">💼</span>
                <span className="text-sm text-gray-500">
                  Baggage: {flightDetails.destination.baggage}
                </span>
              </div>
            </div>
          </section>
          <section>
            <h3 className="mb-3 text-base font-semibold text-blue-600">
              Trạng thái
            </h3>
            <div className="flex flex-col gap-2">
              <div className="flex gap-2 items-center">
                <span className="text-sm text-green-600">✈️</span>
                <span className="text-sm font-medium">
                  Trạng thái: {flightDetails.status.current}
                </span>
              </div>
              <div className="flex gap-2 items-center">
                <span className="text-sm text-red-600">📄</span>
                <span className="text-sm text-gray-500">
                  Mô tả: {flightDetails.status.description}
                </span>
              </div>
              <div className="flex gap-2 items-center">
                <span className="text-sm text-yellow-400">⏱️</span>
                <span className="text-sm text-gray-500">
                  Trễ khởi hành: {flightDetails.status.departureDelay}
                </span>
              </div>
              <div className="flex gap-2 items-center">
                <span className="text-sm text-yellow-400">⏱️</span>
                <span className="text-sm text-gray-500">
                  Trễ đến: {flightDetails.status.arrivalDelay}
                </span>
              </div>
            </div>
          </section>
          <div className="mt-4 text-xs text-center text-gray-500">
            Status Last Updated {flightDetails.status.lastUpdated}
          </div>
          <button
            className="self-center px-6 py-3 text-sm font-semibold text-white bg-blue-600 rounded-lg cursor-pointer border-[none]"
            onClick={onClose}
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
