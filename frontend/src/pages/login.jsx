import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [form,setForm] = useState({email:"",password:""});
  const [error,setError] = useState("");

  const handleChange = (event) => setForm({...form,[event.target.name]:event.target.value});

  const handleSubmit = (event) => {
    event.preventDefault(); setError("");
    axios.post("http://localhost:3000/api/auth/login",form)
      .then(({data})=>{
        localStorage.setItem("Token",data.token);
        localStorage.setItem("User",JSON.stringify(data.user));
        navigate(location.state?.from?.pathname || "/",{replace:true});
      })
      .catch((err)=>setError(err.response?.data?.message || "Unable to login. Check the backend."));
  };

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <div className="auth-logo">+</div>
        <h1>BloodConnect</h1>
        <p>Login to your account</p>
        {error&&<p className="error">{error}</p>}
        <label>Email<input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Enter email" required /></label>
        <label>Password<input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Enter password" required /></label>
        <button className="button primary auth-button">Login</button>
        <p className="auth-bottom">Don't have an account? <Link to="/register">Register</Link></p>
      </form>
    </main>
  );
};

export default Login;
