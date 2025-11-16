// src/store/eventsStore.jsx
import React, { createContext, useContext, useMemo, useState } from "react";
import placeholder from "../assets/placeholder.jpg"; // <-- ensure this exists (see Step A)

const YOU = "Y";

const initialEvents = [
  {
    id: 1,
    title: "Sliema Sunset 5K",
    date: "2025-11-14",
    time: "18:15",
    location: "Tigné Seafront",
    host: "coach",
    visibility: "public",
    description:
      "Join us for an easy 5K along the promenade. Coffee after at Busy Bee ☕️",
    imageUrl: placeholder,
    joined: ["L", "M", "S", "I", "C", "J"],
    likers: ["M", "S"],
  },
  {
    id: 2,
    title: "Ta' Qali Tempo",
    date: "2025-11-16",
    time: "08:00",
    location: "Ta' Qali Park",
    host: "lennox",
    visibility: "private",
    description:
      "2 × 10-min tempo, 3-min jog recoveries. All paces welcome.",
    imageUrl: placeholder,
    joined: ["A", "R"],
    likers: [],
  },
];

const EventsCtx = createContext(null);

export function EventsProvider({ children }) {
  const [events, setEvents] = useState(initialEvents);

  const getEvent = (id) =>
    events.find((e) => String(e.id) === String(id)) || null;

  const toggleJoin = (id) => {
    setEvents((list) =>
      list.map((e) => {
        if (e.id !== id) return e;
        const set = new Set(e.joined ?? []);
        set.has(YOU) ? set.delete(YOU) : set.add(YOU);
        return { ...e, joined: Array.from(set) };
      })
    );
  };

  const toggleLike = (id) => {
    setEvents((list) =>
      list.map((e) => {
        if (e.id !== id) return e;
        const set = new Set(e.likers ?? []);
        set.has(YOU) ? set.delete(YOU) : set.add(YOU);
        return { ...e, likers: Array.from(set) };
      })
    );
  };

  const value = useMemo(
    () => ({ YOU, events, getEvent, toggleJoin, toggleLike }),
    [events]
  );

  return <EventsCtx.Provider value={value}>{children}</EventsCtx.Provider>;
}

export function useEventsStore() {
  const ctx = useContext(EventsCtx);
  if (!ctx) throw new Error("useEventsStore must be used within <EventsProvider>");
  return ctx;
}