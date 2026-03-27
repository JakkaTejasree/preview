import { Link } from "react-router-dom";
import { useState } from "react";
import jobs from "../data";

function JobListPage() {
  const [selectedLocation, setSelectedLocation] = useState("");

  const filteredJobs = selectedLocation
    ? jobs.filter((job) => job.location === selectedLocation)
    : jobs;

  return (
    <div>
      <h2>Available Jobs</h2>

      <select
        value={selectedLocation}
        onChange={(e) => setSelectedLocation(e.target.value)}
      >
        <option value="">Select Location</option>
        <option value="Hyderabad">Hyderabad</option>
        <option value="Bangalore">Bangalore</option>
        <option value="Chennai">Chennai</option>
      </select>

      <br /><br />

      {filteredJobs.map((job) => (
        <div
          key={job.id}
          style={{
            border: "1px solid gray",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "8px"
          }}
        >
          <h3>{job.title}</h3>
          <p>Company: {job.company}</p>
          <p>Location: {job.location}</p>

         <Link to={`/apply/${job.id}`} className="link-btn">
  Apply Now
</Link>
        </div>
      ))}
    </div>
  );
}

export default JobListPage;