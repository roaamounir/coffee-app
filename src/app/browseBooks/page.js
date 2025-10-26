"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import styles from "../styles/Products.module.css";

export default function BrowseBooks() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", description: "", price: "", image: "" });
  const [editingId, setEditingId] = useState(null);

  const fetchProducts = async () => {
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId !== null) {
      await fetch(`/api/products/${editingId}`, {
        method: "PUT",
        body: JSON.stringify(form),
      });
      setEditingId(null);
    } else {
      await fetch("/api/products", { method: "POST", body: JSON.stringify(form) });
    }
    setForm({ name: "", description: "", price: "", image: "" });
    fetchProducts();
  };

  const handleEdit = (p) => {
    setEditingId(p.id);
    setForm({ name: p.name, description: p.description, price: p.price, image: p.image });
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure?")) {
      await fetch(`/api/products/${id}`, { method: "DELETE" });
      fetchProducts();
    }
  };

  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Our Products</h1>

      {/* Centered Form */}
      <div className={styles.formWrapper}>
        <form onSubmit={handleSubmit} className={styles.productFormVertical}>
          <input name="name" placeholder="Product Name" value={form.name} onChange={handleChange} required />
          <input name="description" placeholder="Description" value={form.description} onChange={handleChange} required />
          <input name="price" placeholder="Price" value={form.price} onChange={handleChange} required />
          <input name="image" placeholder="Image URL" value={form.image} onChange={handleChange} required />
          <button type="submit">{editingId ? "Update Product" : "Add Product"}</button>
        </form>
      </div>

      {/* Products Grid */}
      <div className={styles.grid}>
        {products.map(p => (
          <div key={p.id} className={styles.card}>
            <div className={styles.imageContainer}>
              <Image src={p.image} alt={p.name} width={300} height={200} />
            </div>
            <h2>{p.name}</h2>
            <p>{p.description}</p>
            <p>{p.price}</p>
            <div className={styles.cardButtons}>
              <Link href={`/browseBooks/${p.id}`} className={styles.detailsBtn}>Details</Link>
              <button onClick={() => handleEdit(p)} className={styles.editBtn}>Edit</button>
              <button onClick={() => handleDelete(p.id)} className={styles.deleteBtn}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
