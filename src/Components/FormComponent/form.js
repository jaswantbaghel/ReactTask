import { useState } from "react";
import "./form.css";

function Form() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    let validationErrors = {};

    if (!name.trim()) validationErrors.name = "Name is required";
    if (!email.trim()) validationErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      validationErrors.email = "Invalid email format";

    if (!role.trim()) validationErrors.role = "Role is required";

    const existingUsers =
      JSON.parse(localStorage.getItem("users")) || [];
    const emailExists = existingUsers.some(
      (user) => user.email.toLowerCase() === email.toLowerCase()
    );
    if (emailExists) validationErrors.email = "This email already exists!";

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    const newUser = { name, email, role };
    existingUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(existingUsers));

    alert("User added successfully!");

    setName("");
    setEmail("");
    setRole("");
    setErrors({});
  };

  return (
    <div className="form-container">
      <h2>User Form</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input
            placeholder="Enter Name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            placeholder="Enter Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label>Role</label>
          <input
            placeholder="Enter Role"
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />
          {errors.role && <span className="error">{errors.role}</span>}
        </div>

        <button type="submit" className="submit-btn">
          Add User
        </button>
      </form>
    </div>
  );
}

export default Form;
