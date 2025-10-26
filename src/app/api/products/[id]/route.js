import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "public/data/products.json");

const readData = () => JSON.parse(fs.readFileSync(filePath));
const writeData = (data) => fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

export async function PUT(req, { params }) {
  const id = parseInt(params.id);
  const products = readData();
  const updated = await req.json();
  const newProducts = products.map(p => p.id === id ? { ...p, ...updated } : p);
  writeData(newProducts);
  return new Response(JSON.stringify(newProducts), { status: 200 });
}

export async function DELETE(req, { params }) {
  const id = parseInt(params.id);
  const products = readData();
  const newProducts = products.filter(p => p.id !== id);
  writeData(newProducts);
  return new Response(JSON.stringify(newProducts), { status: 200 });
}
