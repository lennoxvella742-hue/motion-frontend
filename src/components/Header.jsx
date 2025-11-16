// src/components/Header.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import "../styles/Header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="logo-area">
        <img src="/Motion-logo.png" alt="Motion logo" className="logo" />
        <span className="logo-text">Motionº</span>
      </div>

      <nav className="header-nav">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/feed">Feed</NavLink>
        <NavLink to="/events">Events</NavLink>
        <NavLink to="/profile">Profile</NavLink>
      </nav>
    </header>
  );
}