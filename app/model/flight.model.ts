export interface Flight {
  id: number;
  time: string;
  destination: string;
  flight: string;
  airline: string;
  airlineColor: string;
  status: string;
}

export interface FlightDetails {
  flightNumber: string;
  origin: {
    airport: string;
    estimatedTime: string;
    actualTime: string;
    terminal: string;
    gate: string;
    baggage: string;
  };
  destination: {
    airport: string;
    estimatedTime: string;
    actualTime: string;
    terminal: string;
    gate: string;
    baggage: string;
  };
  status: {
    current: string;
    description: string;
    departureDelay: string;
    arrivalDelay: string;
    lastUpdated: string;
  };
}
