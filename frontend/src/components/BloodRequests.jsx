import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:3000/api/requests";
const emptyForm = { patientName:"", bloodGroup:"", units:"1", hospital:"", city:"", contactName:"", contactPhone:"", requiredDate:"", details:"" };

const BloodRequests = () => {
  const [form,setForm] = useState(emptyForm);
  const [requests,setRequests] = useState([]);
  const [message,setMessage] = useState("");
  const [error,setError] = useState("");

  const loadRequests = () => {
    axios.get(API_URL).then(({data})=>setRequests(data)).catch(()=>setError("Unable to load blood requests."));
  };
  useEffect(()=>{ loadRequests(); },[]);

  const handleChange = (event) => setForm({...form,[event.target.name]:event.target.value});
  const handleSubmit = (event) => {
    event.preventDefault(); setMessage(""); setError("");
    axios.post(API_URL,form)
      .then(({data})=>{setMessage(`Request created. Tracking ID: ${data.trackingId}`);setForm(emptyForm);loadRequests();})
      .catch((err)=>setError(err.response?.data?.message || "Unable to create request."));
  };

  return (
    <main className="content">
      <div className="page-heading"><h1>Blood Requests</h1><p>Create a blood request and view submitted requests.</p></div>
      {message&&<p className="success">{message}</p>}{error&&<p className="error">{error}</p>}
      <form className="form-card" onSubmit={handleSubmit}>
        <h2>New Blood Request</h2>
        <div className="form-grid">
          <label>Patient Name<input name="patientName" value={form.patientName} onChange={handleChange} required /></label>
          <label>Blood Group<select name="bloodGroup" value={form.bloodGroup} onChange={handleChange} required><option value="">Select group</option>{["A+","A-","B+","B-","AB+","AB-","O+","O-"].map((group)=><option key={group}>{group}</option>)}</select></label>
          <label>Units<input name="units" type="number" min="1" value={form.units} onChange={handleChange} required /></label>
          <label>Required Date<input name="requiredDate" type="date" value={form.requiredDate} onChange={handleChange} required /></label>
          <label>Hospital<input name="hospital" value={form.hospital} onChange={handleChange} required /></label>
          <label>City<input name="city" value={form.city} onChange={handleChange} required /></label>
          <label>Contact Name<input name="contactName" value={form.contactName} onChange={handleChange} required /></label>
          <label>Contact Phone<input name="contactPhone" value={form.contactPhone} onChange={handleChange} pattern="[0-9]{10}" maxLength="10" required /></label>
          <label className="wide">Details<textarea name="details" value={form.details} onChange={handleChange} rows="2" /></label>
        </div>
        <button className="button primary" type="submit">Submit Request</button>
      </form>
      <section className="list-section">
        <h2>All Blood Requests</h2>
        {requests.map((request)=><article className="list-card" key={request._id}>
          <div><b>{request.patientName}</b><p>{request.bloodGroup} · {request.hospital} · {request.city}</p><small>Tracking ID: {request.trackingId}</small></div>
          <span className="status">{request.status}</span>
        </article>)}
        {requests.length===0&&<p>No blood requests found.</p>}
      </section>
    </main>
  );
};

export default BloodRequests;
