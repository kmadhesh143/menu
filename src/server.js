import express from "express";
import cors from "cors";
import fs from "fs";

const app = express();
app.use(cors());
app.use(express.json());

const file = "./src/products.json";

/* GET */
app.get("/products", (req, res) => {
  const data = fs.readFileSync(file, "utf8");
  res.json(JSON.parse(data));
});

/* ADD */
app.post("/products", (req, res) => {
  const data = JSON.parse(fs.readFileSync(file, "utf8"));

  const newItem = {
    id: Date.now(),
    ...req.body
  };

  data.push(newItem);

  fs.writeFileSync(file, JSON.stringify(data, null, 2));

  res.json({ success: true });
});

/* DELETE */
app.delete("/products/:id", (req, res) => {
  let data = JSON.parse(fs.readFileSync(file, "utf8"));

  data = data.filter(item => item.id != req.params.id);

  fs.writeFileSync(file, JSON.stringify(data, null, 2));

  res.json({ success: true });
});

app.listen(5000, () => {
  console.log("Server Started http://localhost:5000");
});