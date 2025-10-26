"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./styles/Home.module.css";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function fetchProducts() {
      const res = await fetch("http://localhost:3000/data/products.json", {
        cache: "no-store",
      });
      const data = await res.json();
      setProducts(data);
    }
    fetchProducts();
  }, []);

  return (
    <main className={styles.alderStyleHome}>
      <div className={styles.overlayBox}>
        <p className={styles.motto}>SLOW DOWN, DRINK BETTER</p>
        <h1>COFFEE FOR CALM Mornings</h1>
        <p className={styles.subtitle}>
          Start every day with intention. Discover single-origin, small-batch
          coffee delivered to your door.
        </p>

        <div className={styles.buttonGroup}>
          <Link href="/browseBooks" className={styles.primaryBtn}>
            SHOP NOW
          </Link>
          <Link href="/About" className={styles.secondaryBtn}>
            ABOUT
          </Link>
        </div>
      </div>
    </main>
  );
}
