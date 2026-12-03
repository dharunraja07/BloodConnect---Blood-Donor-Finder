import { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:3000/api/donors";
const initialForm = { name:"", age:"", gender:"", bloodGroup:"", phone:"", email:"", city:"" };

const DonorRegistration = () => {
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage(""); setError("");
    axios.post(API_URL, form)
      .then(() => { setMessage("Donor registered successfully."); setForm(initialForm); })
      .catch((err) => setError(err.response?.data?.message || "Unable to register donor."));
  };

  return (
    <main className="content">
      <div className="page-heading"><h1>Donor Registration</h1><p>Enter donor details to add them to BloodConnect.</p></div>
      {message && <p className="success">{message}</p>}
      {error && <p className="error">{error}</p>}
      <form className="form-card" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>Name<input name="name" value={form.name} onChange={handleChange} required /></label>
          <label>Age<input name="age" type="number" min="18" value={form.age} onChange={handleChange} required /></label>
          <label>Gender<select name="gender" value={form.gender} onChange={handleChange} required><option value="">Select gender</option><option>Male</option><option>Female</option><option>Other</option></select></label>
          <label>Blood Group<select name="bloodGroup" value={form.bloodGroup} onChange={handleChange} required><option value="">Select group</option>{["A+","A-","B+","B-","AB+","AB-","O+","O-"].map((group)=><option key={group}>{group}</option>)}</select></label>
          <label>Phone<input name="phone" value={form.phone} onChange={handleChange} maxLength="10" pattern="[0-9]{10}" required /></label>
          <label>Email<input name="email" type="email" value={form.email} onChange={handleChange} /></label>
          <label>City<input name="city" value={form.city} onChange={handleChange} required /></label>
        </div>
        <button className="button primary" type="submit">Save Donor</button>
      </form>
    </main>
  );
};

export default DonorRegistration;
