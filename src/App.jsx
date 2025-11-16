// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { EventsProvider } from "./store/eventsStore";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import FeedPage from "./pages/FeedPage";
import EventsPage from "./pages/EventsPage";
import EventDetailPage from "./pages/EventDetailPage";
import ProfilePage from "./pages/ProfilePage";
import "./styles/base.css";
import "./styles/layout.css";
import "./styles/components.css";
import "./styles/events.css";

export default function App() {
  return (
    <BrowserRouter>
      <EventsProvider>
        <div className="sea">
          <Header />
          <main className="container">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/feed" element={<FeedPage />} />
              <Route path="/events" element={<EventsPage />} />
              <Route path="/events/:id" element={<EventDetailPage />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Routes>
          </main>
        </div>
      </EventsProvider>
    </BrowserRouter>
  );
}