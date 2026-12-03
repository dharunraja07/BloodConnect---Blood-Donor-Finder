import { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:3000/api/requests";

const RequestTracking = () => {
  const [trackingId,setTrackingId] = useState("");
  const [request,setRequest] = useState(null);
  const [error,setError] = useState("");

  const trackRequest = (event) => {
    event.preventDefault(); setRequest(null); setError("");
    axios.get(`${API_URL}/${trackingId}`)
      .then(({data})=>setRequest(data))
      .catch((err)=>setError(err.response?.data?.message || "Request not found."));
  };

  return (
    <main className="content">
      <div className="page-heading"><h1>Request Tracking</h1><p>Enter your tracking ID to check the current request status.</p></div>
      <form className="search-form" onSubmit={trackRequest}>
        <label>Tracking ID<input value={trackingId} onChange={(e)=>setTrackingId(e.target.value)} placeholder="Example: BC12345678" required /></label>
        <button className="button primary">Track Request</button>
      </form>
      {error&&<p className="error">{error}</p>}
      {request&&<article className="form-card tracking-card">
        <h2>{request.patientName}</h2>
        <p><b>Tracking ID:</b> {request.trackingId}</p>
        <p><b>Blood Group:</b> {request.bloodGroup}</p>
        <p><b>Hospital:</b> {request.hospital}, {request.city}</p>
        <p><b>Required Date:</b> {new Date(request.requiredDate).toLocaleDateString()}</p>
        <p><b>Status:</b> <span className="status">{request.status}</span></p>
      </article>}
    </main>
  );
};

export default RequestTracking;
