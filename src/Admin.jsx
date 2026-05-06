import React, { useEffect, useState } from "react";
import data from "./products.json";
import "./styles.css";

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    image: ""
  });

  useEffect(() => {
    const saved = localStorage.getItem("redbiteProducts");

    if (saved) {
      setProducts(JSON.parse(saved));
    } else {
      setProducts(data);
      localStorage.setItem(
        "redbiteProducts",
        JSON.stringify(data)
      );
    }
  }, []);

  const saveProducts = (items) => {
    setProducts(items);
    localStorage.setItem(
      "redbiteProducts",
      JSON.stringify(items)
    );
  };

  const addProduct = () => {
    const newItem = {
      id: Date.now(),
      ...form
    };

    const updated = [...products, newItem];
    saveProducts(updated);

    setForm({
      name: "",
      price: "",
      category: "",
      image: ""
    });
  };

  const deleteItem = (id) => {
    const updated = products.filter(
      (item) => item.id !== id
    );
    saveProducts(updated);
  };

  return (
    <div className="admin-page">
      <h1>RedBite Admin Panel</h1>

      <div className="admin-form">
        <input
          placeholder="Food Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          placeholder="Price ₹"
          value={form.price}
          onChange={(e) =>
            setForm({ ...form, price: e.target.value })
          }
        />

        <input
          placeholder="Category"
          value={form.category}
          onChange={(e) =>
            setForm({
              ...form,
              category: e.target.value
            })
          }
        />

        <input
          placeholder="Image URL"
          value={form.image}
          onChange={(e) =>
            setForm({
              ...form,
              image: e.target.value
            })
          }
        />

        <button onClick={addProduct}>
          Add Product
        </button>
      </div>

      <div className="admin-list">
        {products.map((item) => (
          <div className="admin-card" key={item.id}>
            <img
              src={item.image}
              alt={item.name}
            />

            <div>
              <h3>{item.name}</h3>
              <p>{item.price}</p>
              <small>{item.category}</small>
            </div>

            <button
              onClick={() =>
                deleteItem(item.id)
              }
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}