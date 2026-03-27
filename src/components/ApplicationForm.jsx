import { useState } from "react";

function ApplicationForm({ jobId }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    resume: ""
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const validate = () => {
    const newErrors = {};

    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.resume) newErrors.resume = "Resume is required";

    return newErrors;
  };

  const handleChange = e => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = e => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus("loading");

    setTimeout(() => {
      setStatus("success");
    }, 1500);
  };

  if (status === "success") {
    return <h3>Application submitted successfully!</h3>;
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <p>{errors.name}</p>}
      </div>

      <div>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <p>{errors.email}</p>}
      </div>

      <div>
        <textarea
          name="resume"
          placeholder="Paste your resume"
          value={formData.resume}
          onChange={handleChange}
        />
        {errors.resume && <p>{errors.resume}</p>}
      </div>

      <button type="submit">
        {status === "loading" ? "Submitting..." : "Submit Application"}
      </button>
    </form>
  );
}

export default ApplicationForm;