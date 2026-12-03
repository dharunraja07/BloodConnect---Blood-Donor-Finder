import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const API_URL = "http://localhost:3000/api";

const App = () => {
  const [donors, setDonors] = useState([]);
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    axios.get(`${API_URL}/donors`).then(({ data }) => setDonors(data)).catch(() => {});
    axios.get(`${API_URL}/requests`).then(({ data }) => setRequests(data)).catch(() => {});
  }, []);

  return (
    <main className="content">
      <section className="welcome">
        <div>
          <p className="eyebrow">WELCOME TO BLOODCONNECT</p>
          <h1>Every drop can make a difference.</h1>
          <p>Connect blood donors with people who need help. Register as a donor or create a blood request.</p>
          <div className="button-row">
            <Link className="button primary" to="/donor-registration">Become a Donor</Link>
            <Link className="button outline" to="/blood-requests">Request Blood</Link>
          </div>
        </div>
        <div className="welcome-heart">♥</div>
      </section>

      <section className="stats">
        <article><span>Total Donors</span><strong>{donors.length}</strong></article>
        <article><span>Total Requests</span><strong>{requests.length}</strong></article>
        <article><span>Pending Requests</span><strong>{requests.filter((item) => item.status === "Pending").length}</strong></article>
      </section>

      <section className="home-actions">
        <h2>BloodConnect Modules</h2>
        <div className="module-grid">
          <Link to="/donor-registration" className="module-card"><b>01</b><h3>Donor Registration</h3><p>Register new blood donors.</p></Link>
          <Link to="/blood-requests" className="module-card"><b>02</b><h3>Blood Requests</h3><p>Create and view blood requests.</p></Link>
          <Link to="/donor-search" className="module-card"><b>03</b><h3>Donor Search</h3><p>Find donors by group and city.</p></Link>
          <Link to="/request-tracking" className="module-card"><b>04</b><h3>Request Tracking</h3><p>Check request status with tracking ID.</p></Link>
        </div>
      </section>
    </main>
  );
};

export default App;
