import React, { useState } from 'react'

const SignupPage = () => {

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    })

    const handleChange = ({ target: { name, value } }) => {
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        const { username, email, password } = formData
        if (!username || !email || !password) {
            alert('All fields are required')
            return
        }

        console.log('Signup Data:', formData)
    }

    const fields = [
        { name: 'username', type: 'text', placeholder: 'Username' },
        { name: 'email', type: 'email', placeholder: 'Email' },
        { name: 'password', type: 'password', placeholder: 'Password' }
    ]

    return (
        <div className="d-flex justify-content-center align-items-center min-vh-100">
            <div className="row justify-content-center w-100">
                <div className="col-md-4">
                    <form onSubmit={handleSubmit} className="card p-4 shadow">
                        <h3 className="text-center mb-4">Signup</h3>

                        {fields.map(({ name, type, placeholder }) => (
                            <div className="mb-3" key={name}>
                                <input
                                    name={name}
                                    type={type}
                                    className="form-control"
                                    placeholder={placeholder}
                                    value={formData[name]}
                                    onChange={handleChange}
                                />
                            </div>
                        ))}

                        <button type="submit" className="btn btn-primary w-100">
                            Signup
                        </button>

                        {/* Login link */}
                        <p className="text-center mt-3 mb-0">
                            Already signed up?{' '}
                            <span
                                className="text-primary fw-semibold"
                                style={{ cursor: 'pointer' }}
                                onClick={() => console.log('Go to Login')}
                            >
                                Login
                            </span>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default SignupPage
