import Image from "next/image";
import Link from "next/link";
import styles from "../../styles/ProductDetail.module.css";

export const revalidate = 60;

export default async function ProductDetail({ params }) {
  const { id } = params;

  const res = await fetch("http://localhost:3000/data/products.json", {
    next: { revalidate: 60 },
  });
  const products = await res.json();

  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return <p>Product not found</p>;
  }

  return (
    <main className={styles.page}>
      <h1 className={styles.title}>{product.name}</h1>
      <div className={styles.container}>
        <Image
          src={product.image}
          alt={product.name}
          width={500}
          height={300}
          className={styles.image}
        />
        <p className={styles.desc}>{product.description}</p>
        <p className={styles.price}>{product.price}</p>
        <Link href="/browseBooks" className={styles.backButton}>
          ← Back to Products
        </Link>
      </div>
    </main>
  );
}
