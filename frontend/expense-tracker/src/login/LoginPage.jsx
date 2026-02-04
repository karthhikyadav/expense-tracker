import React, { useState } from "react"

const LoginPage = () => {
  // Local state for login form
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault()

    // Simple validation
    if (!formData.email || !formData.password) {
      alert("All fields are required")
      return
    }

    // For now, just log the data
    console.log("Login Data:", formData)

    // Later → send data to backend API
  }

  return (
    <div className="container min-vh-100 d-flex justify-content-center align-items-center">
      <div className="col-md-4">
        <div className="card p-4 shadow">
          <form onSubmit={handleSubmit}>
            <h3 className="text-center mb-4">Login</h3>

            <div className="mb-3">
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <input
                type="password"
                name="password"
                className="form-control"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-success w-100">
              Login
            </button>

            <p className="text-center mt-3">
              Don't have an account? <a href="/signup">Signup</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
