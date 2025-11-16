// src/components/EventCard.jsx
import React, { useState } from "react";

export default function EventCard({ event, isJoined, onJoin, onLike, onOpen }) {
  const [likes, setLikes] = useState(event.likes);

  const handleJoinClick = () => {
    onJoin(event.id, !isJoined);
  };

  const handleLikeClick = () => {
    const nextLikes = likes + 1;
    setLikes(nextLikes);
    onLike(event.id, nextLikes);
  };

  return (
    <article className="event-card" onClick={() => onOpen(event.id)}>
      {/* Image */}
      <div className="event-cover">
        <img src={event.imageUrl} alt={event.title} />
      </div>

      {/* Small Motion corner logo (optional) */}
      <div className="event-card__brand">
        <img src="/assets/Motion-logo.png" alt="Motionº" />
      </div>

      {/* Content */}
      <div className="event-card_inner">
        <div className="event-card_topline">
          <h3 className="event-title">{event.title}</h3>
          <span
            className={`pill pill--${
              event.visibility === "public" ? "public" : "private"
            }`}
          >
            {event.visibility === "public" ? "Public" : "Private"}
          </span>
        </div>

        <p className="event-meta">
          {event.date} · {event.time} · {event.location} · by @{event.host}
        </p>

        <p className="event-desc">{event.description}</p>

        <div
          className="event-card_actions"
          onClick={(e) => e.stopPropagation()}
        >
          <button
         className={`pill join-run ${isJoined ? "joined" : ""}`}
        onClick={handleJoinClick}
        >
        {isJoined ? "Joined ✅" : "Join run"}
        </button>
          <button className="pill pill--neutral" onClick={handleLikeClick}>
            ❤️ {likes}
          </button>
          <button
            className="pill"
            onClick={() => onOpen(event.id)}
          >
            View details
          </button>
        </div>
      </div>
    </article>
  );
}