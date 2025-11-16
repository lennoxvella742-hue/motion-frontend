import React, { useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";

const CHALLENGES = {
  c1: { title: "5K Consistency", summary: "Run 5K 3x this week", tips: "Keep it easy—Zone 2." },
  c2: { title: "200 mins this week", summary: "Total 200 minutes of running", tips: "Split into 3–5 runs." },
  c3: { title: "Sunset Tempo x2", summary: "Two 20-min tempos", tips: "Aim around 10K pace." },
};

export default function ChallengeDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const data = useMemo(() => CHALLENGES[id], [id]);

  if (!data) {
    return (
      <div className="page container">
        <div className="card">
          <h2>Challenge not found</h2>
          <button className="btn" onClick={() => navigate(-1)}>Go back</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page container">
      <div className="card">
        <h2 style={{ marginTop: 0 }}>{data.title}</h2>
        <p style={{ marginTop: 8 }}>{data.summary}</p>
        <hr style={{ border: "none", borderTop: "1px solid #e7eaf0", margin: "16px 0" }} />
        <h3 className="h3">Coach tips</h3>
        <p>{data.tips}</p>

        <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
          <button className="btn" onClick={() => navigate(-1)}>Back</button>
          <button className="btn" style={{ background: "#0b2540" }}>Start challenge</button>
        </div>
      </div>
    </div>
  );
}