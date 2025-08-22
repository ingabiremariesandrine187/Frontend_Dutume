// src/components/Navbar.jsx
import { Link, useNavigate } from "react-router-dom";
import "../Styles/Navbar.css"
export default function Navbar() {
  const navigate = useNavigate();
  const user = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2 className="logo">MyShop</h2>
      <div className="nav-links">
        <Link to="/products">Products</Link>
        {user && <Link to="/orders">My Orders</Link>}
        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        )}
      </div>
    </nav>
  );
}
