import { Link } from "react-router-dom";

const Navbar = () => {
  const user = JSON.parse(localStorage.getItem("User") || "null");

  return (
    <header className="navbar">
      <Link to="/" className="brand"><span className="brand-mark">+</span> BloodConnect</Link>
      <div className="nav-user">
        <span>{user ? `Welcome, ${user.name}` : "Blood Donor Network"}</span>
      </div>
    </header>
  );
};

export default Navbar;
