import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./Edit.css";

function Edit() {
  const { index } = useParams(); 
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users[index];

    if (!user) {
      alert("User not found");
      navigate("/"); 
      return;
    }

    setName(user.name);
    setEmail(user.email);
    setRole(user.role);
  }, [index, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    users[index] = { name, email, role }; 
    localStorage.setItem("users", JSON.stringify(users));

    alert("User updated successfully!");
    navigate("/"); 
  };

  return (
    <div className="form-container">
      <h2>Edit User</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Role</label>
          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="submit-btn">
          Update User
        </button>
      </form>
    </div>
  );
}

export default Edit;
