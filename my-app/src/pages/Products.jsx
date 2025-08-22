// src/pages/Products.jsx
import { useEffect, useState } from "react";
import axios from "axios";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/products").then((res) => {
      setProducts(res.data);
    });
  }, []);

  const placeOrder = async (productId) => {
    const token = localStorage.getItem("token");
    await axios.post(
      "http://localhost:5000/api/orders",
      { productId },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    alert("Order placed!");
  };

  return (
    <div className="page">
      <h2>Products</h2>
      <ul>
        {products.map((p) => (
          <li key={p._id}>
            {p.name} - ${p.price}{" "}
            <button onClick={() => placeOrder(p._id)}>Order</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
