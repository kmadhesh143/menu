import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
app.use(cors());
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filePath = path.join(__dirname, "src", "products.json");

/* GET PRODUCTS */
app.get("/products", (req, res) => {
  const data = fs.readFileSync(filePath, "utf8");
  res.json(JSON.parse(data));
});

/* ADD PRODUCT */
app.post("/products", (req, res) => {
  const data = JSON.parse(fs.readFileSync(filePath, "utf8"));

  const newProduct = {
    id: data.length + 1,
    ...req.body
  };

  data.push(newProduct);

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

  res.json({
    message: "Product Added",
    product: newProduct
  });
});

/* DELETE PRODUCT */
app.delete("/products/:id", (req, res) => {
  let data = JSON.parse(fs.readFileSync(filePath, "utf8"));

  data = data.filter(item => item.id != req.params.id);

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

  res.json({ message: "Deleted Successfully" });
});

app.listen(5000, () => {
  console.log("Server Running: http://localhost:5000");
});