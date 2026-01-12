import { useState } from "react";

export default function Challenge15_FormSubmit() {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(formData);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="section">
      <form onSubmit={handleSubmit} className="section">
        <input
          className="input"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
        />
        <input
          className="input"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        <button className="button" type="submit">
          Submit
        </button>
      </form>
      {submitted && (
        <div className="card">
          <p>Name: {submitted.name}</p>
          <p>Email: {submitted.email}</p>
        </div>
      )}
    </div>
  );
}
