// "use client";
// import React, { useState } from 'react';
// import { FlightHeader } from './component/FlightHeader';
// import { FlightSearchControls } from './component/FlightSearchControls';
// import { FlightTabs } from './component/FlightTabs';
// import { FlightTable } from './component/FlightTable';
// import { FlightModal } from './component/FlightModal';
// import { Flight, FlightDetails } from '../model/flight.model';

// export const FlightTracker: React.FC = () => {
//   const [selectedAirport, setSelectedAirport] = useState("Nội Bài");
//   const [selectedDate, setSelectedDate] = useState("07/10/2025");
//   const [searchText, setSearchText] = useState("");
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedFlight, setSelectedFlight] = useState<FlightDetails | null>(null);
//   const [activeTab, setActiveTab] = useState("Chuyến đến");

//   const flights: Flight[] = [
//     { id: 1, time: "23:10", destination: "SGN", flight: "VJ 174", airline: "VietJet Air", airlineColor: "#FF6B6B", status: "On Time" },
//     { id: 2, time: "23:31", destination: "ANC", flight: "FX 9795", airline: "FedEx", airlineColor: "#4ECDC4", status: "On Time" },
//     { id: 3, time: "23:45", destination: "ICN", flight: "7C 2201", airline: "Jeju Air", airlineColor: "#FF8A50", status: "On Time" },
//     { id: 4, time: "00:05", destination: "NRT", flight: "NH 8447", airline: "ANA", airlineColor: "#45B7D1", status: "On Time" },
//     { id: 5, time: "00:05", destination: "SGN", flight: "VN 224", airline: "Vietnam Airlines", airlineColor: "#F39C12", status: "On Time" },
//     { id: 6, time: "00:05", destination: "SGN", flight: "KG 3224", airline: "Kyrgyzstan", airlineColor: "#9B59B6", status: "On Time" },
//     { id: 7, time: "00:10", destination: "BKK", flight: "VN 616", airline: "Vietnam Airlines", airlineColor: "#F39C12", status: "On Time" },
//     { id: 8, time: "00:10", destination: "BKK", flight: "LY 8241", airline: "El Al", airlineColor: "#3498DB", status: "On Time" },
//     { id: 9, time: "00:10", destination: "BKK", flight: "PG 4283", airline: "Bangkok Airways", airlineColor: "#8E44AD", status: "On Time" },
//     { id: 10, time: "00:20", destination: "ICN", flight: "OZ 933", airline: "Asiana Airlines", airlineColor: "#E74C3C", status: "On Time" },
//     { id: 11, time: "00:20", destination: "SGN", flight: "VJ 172", airline: "VietJet Air", airlineColor: "#FF6B6B", status: "On Time" },
//     { id: 12, time: "00:35", destination: "PVG", flight: "9C 6967", airline: "Spring Airlines", airlineColor: "#27AE60", status: "On Time" }
//   ];

//   const airports = [
//     "Nội Bài",
//     "Tân Sơn Nhất",
//     "Đà Nẵng",
//     "Cam Ranh",
//     "Phú Quốc",
//   ];

//   const tabs = ["Chuyến đến", "Chuyến đi"];

//   const handleAirportChange = (airport: string) => {
//     setSelectedAirport(airport);
//   };

//   const handleDateChange = (date: string) => {
//     setSelectedDate(date);
//   };

//   const handleSearch = () => {
//     console.log("Search flights");
//   };

//   const handleTabChange = (tab: string) => {
//     setActiveTab(tab);
//   };

//   const handleFlightClick = async (flight: Flight) => {
//     // Simulate API call
//     const details: FlightDetails = {
//       flightNumber: flight.flight,
//       origin: {
//         airport: "Ho Chi Minh Tan Son Nhat International Airport (SGN)",
//         estimatedTime: "22:00 (+07)",
//         actualTime: "22:31 (+07)",
//         terminal: "3",
//         gate: "N/A",
//         baggage: "N/A",
//       },
//       destination: {
//         airport: "Hanoi Noi Bai International Airport (HAN)",
//         estimatedTime: "00:05 (+07)",
//         actualTime: "00:29 (+07)",
//         terminal: "1",
//         gate: "N/A",
//         baggage: "N/A",
//       },
//       status: {
//         current: "Arrived",
//         description: "Delayed by 24m",
//         departureDelay: "31 phút",
//         arrivalDelay: "24 phút",
//         lastUpdated: "More Than 3 Hours Ago",
//       },
//     };
//     setSelectedFlight(details);
//     setIsModalOpen(true);
//   };

//   const handleCloseModal = () => {
//     setIsModalOpen(false);
//     setSelectedFlight(null);
//   };

//   return (
//     <main className="min-h-screen bg-gray-50 text-zinc-900">
//       <FlightHeader />
//       <FlightSearchControls
//         selectedAirport={selectedAirport}
//         airports={airports}
//         onAirportChange={handleAirportChange}
//         onDateChange={handleDateChange}
//         onSearch={handleSearch}
//       />
//       <FlightTabs
//         activeTab={activeTab}
//         tabs={tabs}
//         onTabChange={handleTabChange}
//       />
//       <FlightTable
//         flights={flights}
//         onFlightClick={handleFlightClick}
//       />
//       <footer className="px-8 pt-0 pb-8 text-xs text-gray-500">
//         (*): thời gian theo điều kiện chuẩn
//       </footer>
//       <div className="justify-center items-center">
//         <FlightModal
//         isOpen={isModalOpen}
//         flightDetails={selectedFlight}
//         onClose={handleCloseModal}
//       />
//       </div>
//     </main>
//   );
// };

// export default FlightTracker;

export default function FlightPage() {
  return (
    <div className="min-h-screen bg-gray-50 text-zinc-900 flex justify-center items-center p-4">
      <h1 className="text-2xl font-bold">Flight Tracker Coming Soon!</h1>
    </div>
  );
}
