import React from "react";
import { useNavigate } from "react-router-dom";

const CHALLENGES = [
  { id: "c1", title: "5K Consistency",   daysLeft: 5,  summary: "Run 5K 3x this week", tips: "Keep it easy—Zone 2." },
  { id: "c2", title: "200 mins this week", daysLeft: 3,  summary: "Total 200 minutes of running", tips: "Split into 3–5 runs." },
  { id: "c3", title: "Sunset Tempo x2",  daysLeft: 7,  summary: "Two 20-min tempos", tips: "Aim around 10K pace." },
];

export default function ActiveChallengesCarousel() {
  const navigate = useNavigate();

  const openChallenge = (id) => navigate(`/challenges/${id}`);

  return (
    <div className="card">
      <h3 className="h3" style={{ marginBottom: 12 }}>Active Challenges</h3>
      <p style={{ marginTop: 0, color: "rgba(12,18,34,.7)" }}>
        Hi Lennox, here’s your lineup:
      </p>

      <div className="challenge-list">
        {CHALLENGES.map(ch => (
          <button
            key={ch.id}
            className="challenge-item"
            onClick={() => openChallenge(ch.id)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && openChallenge(ch.id)}
            aria-label={`Open challenge ${ch.title}`}
          >
            <span className="challenge-title">{ch.title}</span>
            <span className="challenge-right">{ch.daysLeft} days left</span>
          </button>
        ))}
      </div>
    </div>
  );
}