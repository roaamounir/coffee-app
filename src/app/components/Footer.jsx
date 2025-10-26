"use client";

import Link from "next/link";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer style={{ background: "#2e1f0d", color: "white", padding: "30px 10px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "20px" }}>
        <div style={{ fontWeight: "bold", fontSize: "22px" }}>COFFEE
          <p style={{ fontSize: "14px", color: "#ccc", marginTop: "5px" }}>SLOW DOWN, DRINK BETTER</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <h3>Quick Links</h3>
          <Link href="/">Home</Link>
          <Link href="/browseBooks">Browse Books</Link>
          <Link href="/bookStore">Book Stores</Link>
          <Link href="/sellBooks">Sell Books</Link>
        </div>
        <div>
          <h3>Follow Us</h3>
          <div style={{ display: "flex", gap: "15px", fontSize: "20px" }}>
            <FaFacebookF />
            <FaTwitter />
            <FaInstagram />
          </div>
        </div>
      </div>
      <div style={{ textAlign: "center", marginTop: "25px", fontSize: "14px", color: "#aaa" }}>
        © {new Date().getFullYear()} CoffeeBooks. All Rights Reserved.
      </div>
    </footer>
  );
}
