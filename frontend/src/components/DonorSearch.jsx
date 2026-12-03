import { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:3000/api/donors/search";

const DonorSearch = () => {
  const [bloodGroup,setBloodGroup] = useState("");
  const [city,setCity] = useState("");
  const [donors,setDonors] = useState([]);
  const [searched,setSearched] = useState(false);
  const [error,setError] = useState("");

  const searchDonors = (event) => {
    event.preventDefault(); setError(""); setSearched(true);
    axios.get(API_URL,{params:{bloodGroup,city}})
      .then(({data})=>setDonors(data))
      .catch(()=>setError("Unable to search donors."));
  };

  return (
    <main className="content">
      <div className="page-heading"><h1>Donor Search</h1><p>Search registered donors by blood group and city.</p></div>
      <form className="search-form" onSubmit={searchDonors}>
        <label>Blood Group<select value={bloodGroup} onChange={(e)=>setBloodGroup(e.target.value)}><option value="">All groups</option>{["A+","A-","B+","B-","AB+","AB-","O+","O-"].map((group)=><option key={group}>{group}</option>)}</select></label>
        <label>City<input value={city} onChange={(e)=>setCity(e.target.value)} placeholder="Enter city" /></label>
        <button className="button primary">Search</button>
      </form>
      {error&&<p className="error">{error}</p>}
      <section className="results">
        <h2>Search Results</h2>
        {!searched&&<p>Enter a blood group or city to search.</p>}
        {searched&&donors.length===0&&<p>No donors found.</p>}
        <div className="donor-grid">{donors.map((donor)=><article className="list-card" key={donor._id}>
          <div><b>{donor.name}</b><p>{donor.bloodGroup} · {donor.city}</p><small>{donor.phone}</small></div>
          <a className="button outline" href={`tel:${donor.phone}`}>Call</a>
        </article>)}</div>
      </section>
    </main>
  );
};

export default DonorSearch;
