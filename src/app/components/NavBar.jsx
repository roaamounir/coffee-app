"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "20px 40px",
      background: "#2e1f0d",
      color: "white"
    }}>
      <div style={{ fontSize: "24px", fontWeight: "bold", cursor: "pointer" }}>COFFEE</div>
      <div style={{ display: "flex", gap: "25px" }}>
        <Link href="/">Home</Link>
        <Link href="/About">About</Link>
        <Link href="/browseBooks">Products</Link>
        <Link href="/Contact">Contact</Link>
      </div>
    </nav>
  );
}
