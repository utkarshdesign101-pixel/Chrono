import React from "react";
import MapGL, { Marker } from "react-map-gl";

export interface Event {
  id: number;
  title: string;
  year: string;
  type: string;
  description: string;
  location: { lat: number; lng: number };
}

interface ChronoMapProps {
  events: Event[];
  onSelect: (event: Event) => void;
  mapboxToken: string | undefined;
}

const fallbackStyle: React.CSSProperties = {
  width: "100%",
  height: "100%",
  background: "#222 url('https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80') center/cover no-repeat",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#fff",
  fontSize: 24,
};

export const ChronoMap: React.FC<ChronoMapProps> = ({ events, onSelect, mapboxToken }) => {
  if (!mapboxToken) {
    return <div style={fallbackStyle}>Mapbox token missing. Map unavailable.</div>;
  }
  return (
    <MapGL
      initialViewState={{ longitude: 0, latitude: 20, zoom: 1.2 }}
      style={{ width: "100%", height: "100%" }}
      mapStyle="mapbox://styles/mapbox/streets-v11"
      mapboxAccessToken={mapboxToken}
    >
      {events.map((event) => (
        <Marker
          key={event.id}
          longitude={event.location.lng}
          latitude={event.location.lat}
          anchor="bottom"
          onClick={() => onSelect(event)}
        >
          <div className="bg-blue-500 rounded-full w-4 h-4 border-2 border-white cursor-pointer" title={event.title}></div>
        </Marker>
      ))}
    </MapGL>
  );
};
