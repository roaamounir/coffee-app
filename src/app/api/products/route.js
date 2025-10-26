import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "public/data/products.json");

const readData = () => JSON.parse(fs.readFileSync(filePath));
const writeData = (data) => fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

export async function GET() {
  const products = readData();
  return new Response(JSON.stringify(products), { status: 200 });
}

export async function POST(req) {
  const products = readData();
  const newProduct = await req.json();
  newProduct.id = Date.now();
  products.push(newProduct);
  writeData(products);
  return new Response(JSON.stringify(products), { status: 201 });
}
