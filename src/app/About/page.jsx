"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "../styles/About.module.css";

export default function About() {
  return (
    <main className={styles.aboutMain}>
      <div className={styles.aboutContainer}>
        <div>
          <Image
            src="https://images.unsplash.com/photo-1515694590185-73647ba02c10?q=80&w=1170&auto=format&fit=crop"
            alt="Fresh Coffee Beans"
            width={500}
            height={400}
            className={styles.aboutImage}
          />
        </div>
        <div>
          <h1 className={styles.aboutHeading}>
            Savor Our Carefully Crafted Coffee
          </h1>
          <p className={styles.aboutText}>
            Every morning starts with coffee that's cared for every step of the way. We work with small farms across Latin America, Africa, and Asia. Our beans are roasted in small batches to deliver the best flavor.
          </p>
        </div>
        <div>
          <h2 className={styles.aboutSubheading}>Sustainability in Every Sip</h2>
          <p className={styles.aboutText}>
            Our packaging is 100% biodegradable, and our supply chain is carbon-neutral. We support regenerative farming and fair pricing.
          </p>
          <Link href="/browseBooks" className={styles.aboutButton}>
            Explore Our Collection
          </Link>
        </div>
        <div>
          <Image
            src="https://images.unsplash.com/photo-1607681034540-2c46cc71896d?q=80&w=1170&auto=format&fit=crop"
            alt="Coffee Preparation"
            width={500}
            height={400}
            className={styles.aboutImage}
          />
        </div>
      </div>
    </main>
  );
}
