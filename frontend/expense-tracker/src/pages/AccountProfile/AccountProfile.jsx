import React, { useState } from "react";
import "./AccountProfile.css";
// import avatar from "./avatar.png"; // optional (or use emoji)

const AccountProfile = () => {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="page">
      <h3 className="logo">Expense Tracker</h3>

      <div className="card">
        <h2>Create an Account</h2>
        <p className="subtitle">
          Join us today by entering your details below.
        </p>

        {/* Avatar */}
        <div className="avatar">
          {/* <img
            src={avatar}
            alt="profile"
            onError={(e) => (e.target.style.display = "none")}
          /> */}
          <span className="delete">🗑️</span>
        </div>
        

        {/* Form */}
        <form>
          <div className="row">
            <div className="field">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                placeholder="karthik"
                value={form.fullName}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label>Enter the email</label>
              <input
                type="email"
                name="email"
                placeholder="karthik444@.com"
                value={form.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="field password-field">
            <label>Password</label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Min 8 Characters"
              value={form.password}
              onChange={handleChange}
            />
            <span
              className="eye"
              onClick={() => setShowPassword(!showPassword)}
            >
              👁️
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AccountProfile;
