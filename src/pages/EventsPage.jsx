// src/pages/EventsPage.jsx
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import EventCard from "../components/EventCard";
import { Link } from "react-router-dom";

const SEED = [
  {
    id: 1,
    title: "Sliema Sunset 5K",
    date: "2025-11-14",
    time: "18:15",
    location: "Tigné Seafront",
    host: "coach",
    visibility: "public",
    description: "Easy 5K along the promenade. Coffee after at Busy Bee.",
    imageUrl: "/images/placeholder.jpg",
    likes: 2,
  },
  {
    id: 2,
    title: "Ta' Qali Tempo",
    date: "2025-11-16",
    time: "08:00",
    location: "Ta' Qali Park",
    host: "lennox",
    visibility: "private",
    description: "2 × 10-min tempo, 3-min jog recoveries. All paces welcome.",
    imageUrl: "/images/placeholder.jpg",
    likes: 0,
  },
];

export default function EventsPage() {
  const navigate = useNavigate();
  const [events, setEvents] = useState(SEED);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("soonest");
  const [joined, setJoined] = useState(() => new Set());

  const filtered = useMemo(() => {
    let list = [...events];
    if (filter !== "all") {
      list = list.filter((e) =>
        filter === "social" ? e.visibility === "public" : e.visibility === "private"
      );
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (e) => e.title.toLowerCase().includes(q) || e.location.toLowerCase().includes(q)
      );
    }
    list.sort((a, b) => {
      const ta = +new Date(a.date + " " + (a.time || "00:00"));
      const tb = +new Date(b.date + " " + (b.time || "00:00"));
      return sortBy === "soonest" ? ta - tb : tb - ta;
    });
    return list;
  }, [events, query, filter, sortBy]);

  const handleOpen = (id) => navigate(`/events/${id}`);
  const handleJoin = (id, willJoin) => {
    setJoined((prev) => {
      const next = new Set(prev);
      willJoin ? next.add(id) : next.delete(id);
      return next;
    });
  };
  const handleLike = (id, nextLikes) => {
    setEvents((prev) => prev.map((e) => (e.id === id ? { ...e, likes: nextLikes } : e)));
  };

  return (
    <main className="route-events">
      <div className="container">
        <h1 className="page-title">Events</h1>

        <div className="search-row">
          <input
            className="events-search"
            type="text"
            placeholder="Search events..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="events-controls">
          <div className="filters">
            {["all", "social", "workout"].map((key) => (
              <button
                key={key}
                type="button"
                className={`chip ${filter === key ? "chip--active" : ""}`}
                onClick={() => setFilter(key)}
              >
                {key === "all" ? "All" : key[0].toUpperCase() + key.slice(1)}
              </button>
            ))}
          </div>

          <div className="sort-select-wrapper">
            <label htmlFor="sort-select" className="sort-label">
              Sort
            </label>
            <select
              id="sort-select"
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="soonest">Date (soonest)</option>
              <option value="latest">Date (latest)</option>
            </select>
          </div>
        </div>

        <section className="events-list">
          {filtered.map((ev) => (
            <EventCard
              key={ev.id}
              event={ev}
              isJoined={joined.has(ev.id)}
              onJoin={handleJoin}
              onLike={handleLike}
              onOpen={handleOpen}
            />
          ))}
        </section>
      </div>
    </main>
  );
}