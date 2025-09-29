import { useState } from "react";
import { ChronoMap } from "./components/ChronoMap";
import type { Event } from "./components/ChronoMap";
import eventsData from "./data/events.json";
import './App.css'

const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN;

export default function App() {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [filteredEvents] = useState<Event[]>(eventsData as Event[]);
  // TODO: Add filter logic and timeline slider state

  // Handler to ensure correct type for ChronoMap
  const handleSelect = (event: Event) => setSelectedEvent(event);

  return (
    <div className="flex h-screen">
      {/* Left panel: Filters & toggles */}
      <aside className="w-1/5 bg-gray-100 p-4 border-r overflow-y-auto">
        <h2 className="font-bold mb-2">Filters</h2>
        {/* TODO: Add filter controls */}
        <div className="text-gray-500 italic">(Filters coming soon)</div>
      </aside>
      {/* Middle panel: Map + timeline */}
      <main className="flex-1 flex flex-col">
        <div className="flex-1 min-h-0">
          <ChronoMap
            events={filteredEvents}
            onSelect={handleSelect}
            mapboxToken={MAPBOX_TOKEN}
          />
        </div>
        <div className="h-20 bg-gray-200 flex items-center justify-center border-t">
          {/* TODO: Timeline slider */}
          <span className="text-gray-500 italic">(Timeline slider coming soon)</span>
        </div>
      </main>
      {/* Right panel: Event details */}
      <aside className="w-1/4 bg-white p-4 border-l overflow-y-auto">
        <h2 className="font-bold mb-2">Event Details</h2>
        {selectedEvent ? (
          <div>
            <h3 className="text-lg font-semibold">{selectedEvent.title}</h3>
            <div className="text-sm text-gray-600">{selectedEvent.year} &mdash; {selectedEvent.type}</div>
            <p className="mt-2">{selectedEvent.description}</p>
          </div>
        ) : (
          <div className="text-gray-500 italic">Select an event on the map.</div>
        )}
      </aside>
    </div>
  );
}
