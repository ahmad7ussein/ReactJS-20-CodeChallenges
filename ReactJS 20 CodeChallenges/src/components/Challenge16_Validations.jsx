import { useState } from "react";

export default function Challenge16_Validations() {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};
    if (formData.name.trim().length < 3) {
      nextErrors.name = "Name must be at least 3 characters.";
    }
    if (!formData.email.includes("@")) {
      nextErrors.email = "Email must include @.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    validate();
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="section">
      <div>
        <input
          className="input"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <div className="error-text">{errors.name}</div>}
      </div>
      <div>
        <input
          className="input"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <div className="error-text">{errors.email}</div>}
      </div>
      <button className="button" type="submit">
        Validate
      </button>
    </form>
  );
}
