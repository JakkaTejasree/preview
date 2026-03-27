import { useParams } from "react-router-dom";
import ApplicationForm from "../components/ApplicationForm";

function ApplyPage() {
  const { id } = useParams();

  return (
    <div>
      <h2>Apply for Job ID: {id}</h2>
      <ApplicationForm jobId={id} />
    </div>
  );
}

export default ApplyPage;