import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

const Register = () => {
  const navigate = useNavigate();
  const [form,setForm] = useState({name:"",email:"",password:""});
  const [error,setError] = useState("");
  const [message,setMessage] = useState("");

  const handleChange = (event) => setForm({...form,[event.target.name]:event.target.value});

  const handleSubmit = (event) => {
    event.preventDefault(); setError(""); setMessage("");
    axios.post("http://localhost:3000/api/auth/register",form)
      .then(({data})=>{setMessage(data.message);setTimeout(()=>navigate("/login"),700);})
      .catch((err)=>setError(err.response?.data?.message || "Unable to create account."));
  };

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <div className="auth-logo">+</div>
        <h1>BloodConnect</h1>
        <p>Create your account</p>
        {error&&<p className="error">{error}</p>}{message&&<p className="success">{message}</p>}
        <label>Full Name<input name="name" value={form.name} onChange={handleChange} placeholder="Enter your name" required /></label>
        <label>Email<input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Enter email" required /></label>
        <label>Password<input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Minimum 8 characters" minLength="8" required /></label>
        <button className="button primary auth-button">Create Account</button>
        <p className="auth-bottom">Already have an account? <Link to="/login">Login</Link></p>
      </form>
    </main>
  );
};

export default Register;
