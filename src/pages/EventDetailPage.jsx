import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useEventsStore } from "../store/eventsStore";  // ✅ add this
import heroFallback from "../assets/placeholder.jpg";   // optional local fallback
import "../styles/events.css";
import "../styles/components.css";

export default function EventDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { YOU, getEvent, toggleJoin, toggleLike } = useEventsStore();

  const event = getEvent(id);

  const [comments, setComments] = useState([]);
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);

  if (event === null) {
    return (
      <div className="container" style={{ padding: "24px 0" }}>
        <h1 className="page-title">Event not found</h1>
        <button className="pill" onClick={() => navigate("/events")}>
          ← Back to Events
        </button>
      </div>
    );
  }

  const isJoined = (event.joined ?? []).includes(YOU);
  const isLiked = (event.likers ?? []).includes(YOU);
  const likesCount = (event.likers ?? []).length;

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  const addComment = () => {
    const text = draft.trim();
    if (!text) return;
    const now = new Date();
    const ts = now.toLocaleString("en-GB", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    setComments((arr) => [{ id: Date.now(), author: "You", text, ts }, ...arr]);
    setDraft("");
  };

  return (
    <div className="container event-detail route-events">
      {/* HERO */}
      <div className={`event-hero ${event.imageUrl ? "has-image" : ""}`}>
        {event.imageUrl && (
          <>
            <img className="event-hero__img" src={event.imageUrl} alt={event.title} />
            <div className="event-hero__overlay" />
          </>
        )}
      </div>

      {/* HEADER */}
      <header className="event-header" style={{ marginTop: 8 }}>
        <h1 className="event-title">{event.title}</h1>
        <span
          className={`pill ${
            event.visibility === "public" ? "pill--public" : "pill--private"
          }`}
        >
          {event.visibility === "public" ? "Public" : "Private"}
        </span>
      </header>

      {/* META */}
      <div className="event-meta-row" style={{ marginTop: 10 }}>
        <span>{event.date}</span>
        <span> · </span>
        <span>{event.time}</span>
        <span> · </span>
        <span>{event.location}</span>
        <span> · </span>
        <span>by @{event.host}</span>
      </div>

      {/* ACTIONS */}
      <div
        className="event-actions"
        style={{ marginTop: 14, display: "flex", gap: 10, flexWrap: "wrap" }}
      >
        <button
          className={`pill join-run ${isJoined ? "joined" : ""}`}
          onClick={() => toggleJoin(event.id)}
        >
          {isJoined ? "Joined ✅" : "Join run"}
        </button>

        <button
          className={`pill ${isLiked ? "pill--like-on" : "pill--neutral"}`}
          onClick={() => toggleLike(event.id)}
        >
          ❤️ Liked · {likesCount}
        </button>

        <button className="pill pill--neutral" onClick={handleShare}>
          Share
        </button>
        {copied && <span className="share-chip tiny-muted">Copied!</span>}
      </div>

      {/* DESCRIPTION */}
      <div className="event-card" style={{ marginTop: 14, padding: 16 }}>
        {event.description}
      </div>

      {/* ATTENDEES */}
      <section className="event-card" style={{ marginTop: 16, padding: 16 }}>
        <div
          style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
        >
          <h3 style={{ margin: 0 }}>Attendees</h3>
          <span>{(event.joined ?? []).length}</span>
        </div>

        <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
          {(event.joined ?? []).length === 0 ? (
            <div className="empty-hint">Be the first to join 👟</div>
          ) : (
            (event.joined ?? []).map((ch, i) => (
              <div
                key={i}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 999,
                  background: "rgba(255,255,255,.08)",
                  border: "1px solid rgba(255,255,255,.08)",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <span style={{ fontWeight: 700 }}>
                  {ch[0] === ch[0].toUpperCase() ? ch : ch[0].toUpperCase()}
                </span>
              </div>
            ))
          )}
        </div>
      </section>

      {/* LIKES */}
      <section className="event-card" style={{ marginTop: 12, padding: 16 }}>
        <div
          style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
        >
          <h3 style={{ margin: 0 }}>Likes</h3>
          <span>{(event.likers ?? []).length}</span>
        </div>

        <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
          {(event.likers ?? []).length === 0 ? (
            <div className="empty-hint">No likes yet — tap ❤️ to appreciate</div>
          ) : (
            (event.likers ?? []).map((ch, i) => (
              <div
                key={i}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 999,
                  background: "rgba(255,255,255,.08)",
                  border: "1px solid rgba(255,255,255,.08)",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <span style={{ fontWeight: 700 }}>
                  {ch[0] === ch[0].toUpperCase() ? ch : ch[0].toUpperCase()}
                </span>
              </div>
            ))
          )}
        </div>
      </section>

      {/* COMMENTS */}
<section className="event-card comments" style={{ marginTop: 12, padding: 16 }}>
  <div
    style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}
  >
    <h3 style={{ margin: 0 }}>Comments</h3>
    <span>{comments.length}</span>
  </div>

  <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
    <input
      type="text"
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      placeholder="Write a comment..."
      className="comment-input"
    />
    <button className="pill" onClick={addComment}>Send</button>
  </div>

  <div style={{ display: "grid", gap: 10 }}>
    {comments.length === 0 ? (
      <div className="empty-hint">Start the conversation 💬</div>
    ) : (
      comments.map((c) => (
        <div key={c.id} className="comment-item">
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "rgba(255,255,255,.08)",
              border: "1px solid rgba(255,255,255,.08)",
              display: "grid",
              placeItems: "center",
              fontWeight: 700,
            }}
            title={c.author}
          >
            {c.author[0].toUpperCase()}
          </div>
          <div>
            <div className="tiny-muted" style={{ marginBottom: 2 }}>
              <strong>{c.author}</strong> · {c.ts}
            </div>
            <div>{c.text}</div>
          </div>
        </div>
      ))
    )}
  </div>
</section>

      {/* BACK */}
      <div style={{ margin: "16px 0 40px" }}>
        <button className="pill pill--neutral" onClick={() => navigate("/events")}>
          ← Back to Events
        </button>
      </div>
    </div>
  );
}