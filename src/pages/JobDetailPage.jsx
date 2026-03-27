import { useParams, Link } from "react-router-dom";
import jobs from "../data";

function JobDetailPage() {
  const { id } = useParams();

  const job = jobs.find((job) => job.id === parseInt(id));

  if (!job) {
    return <h2>Job Not Found</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>{job.title}</h2>
      <p><strong>Company:</strong> {job.company}</p>
      <p><strong>Location:</strong> {job.location}</p>
      <p><strong>Description:</strong> This is a great opportunity to work with our team.</p>

      <br />

      <Link to={`/apply/${job.id}`}>
        <button>Apply Now</button>
      </Link>
    </div>
  );
}

export default JobDetailPage;