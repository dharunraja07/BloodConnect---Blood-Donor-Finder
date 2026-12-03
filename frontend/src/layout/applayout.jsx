import { NavLink, Outlet, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";

const AppLayout = () => {
  const navigate = useNavigate();
  const linkClass = ({ isActive }) => isActive ? "side-link selected" : "side-link";

  const logout = () => {
    localStorage.removeItem("Token");
    localStorage.removeItem("User");
    navigate("/login");
  };

  return (
    <div className="app-layout">
      <Navbar />
      <div className="layout-body">
        <aside className="sidebar">
          <p className="side-title">MAIN MENU</p>
          <NavLink to="/" end className={linkClass}>Dashboard</NavLink>
          <NavLink to="/donor-registration" className={linkClass}>Donor Registration</NavLink>
          <NavLink to="/blood-requests" className={linkClass}>Blood Requests</NavLink>
          <NavLink to="/donor-search" className={linkClass}>Donor Search</NavLink>
          <NavLink to="/request-tracking" className={linkClass}>Request Tracking</NavLink>
          <button className="logout-button" onClick={logout}>Logout</button>
        </aside>
        <div className="page-content"><Outlet /></div>
      </div>
    </div>
  );
};

export default AppLayout;
