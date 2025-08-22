// src/pages/Orders.jsx
import { useEffect, useState } from "react";
import axios from "axios";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios
      .get("http://localhost:5000/api/orders", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setOrders(res.data));
  }, []);

  return (
    <div className="page">
      <h2>My Orders</h2>
      <ul>
        {orders.map((o) => (
          <li key={o._id}>
            {o.product?.name} - {o.status}
          </li>
        ))}
      </ul>
    </div>
  );
}
