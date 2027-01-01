
import { useState } from "react";

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    Student_Name: "",
    Email: "",
    Password: "",
    Mobile_Number: "",
  });

  const [errors, setErrors] = useState({});

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Validate all fields
  const validateForm = () => {
    const newErrors = {};

    // Student Name validation
    if (!formData.Student_Name.trim()) {
      newErrors.Student_Name = "Student Name is required";
    }

    // Email validation
    if (!formData.Email.trim()) {
      newErrors.Email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.Email)) {
      newErrors.Email = "Please enter a valid email";
    }

    // Password validation
    if (!formData.Password) {
      newErrors.Password = "Password is required";
    } else if (formData.Password.length < 8) {
      newErrors.Password = "Password must be at least 8 characters";
    }

    // Mobile Number validation
    if (!formData.Mobile_Number.trim()) {
      newErrors.Mobile_Number = "Mobile Number is required";
    } else if (!/^[6-9][0-9]{9}$/.test(formData.Mobile_Number)) {
      newErrors.Mobile_Number = "Enter a valid 10-digit mobile number";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (event) => {
    event.preventDefault();

    if (validateForm()) {
      alert("Registration successful!");

      setFormData({
        Student_Name: "",
        Email: "",
        Password: "",
        Mobile_Number: "",
      });

      setErrors({});
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-7 col-lg-5">

          <div className="card registration-card shadow-lg border-0">

            <div className="card-body p-4 p-md-5">

              <h2 className="text-center fw-bold text-primary mb-2">
                Student Registration
              </h2>

              <p className="text-center text-muted mb-4">
                Please fill in your details
              </p>

              <form onSubmit={handleSubmit} noValidate>

                {/* Student Name */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Student Name
                  </label>
                  <input
                    type="text"
                    name="Student_Name"
                    value={formData.Student_Name}
                    onChange={handleChange}
                    className={`form-control ${errors.Student_Name ? "is-invalid" : ""}`}
                    placeholder="Enter your name"
                  />
                  {errors.Student_Name && (
                    <p className="text-danger mt-1">
                      {errors.Student_Name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="Email"
                    value={formData.Email}
                    onChange={handleChange}
                    className={`form-control ${errors.Email ? "is-invalid" : ""}`}
                    placeholder="Enter your email"
                  />
                  {errors.Email && (
                    <p className="text-danger mt-1">
                      {errors.Email}
                    </p>
                  )}
                </div>
                {/* Password */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Password
                  </label>
                  <input
                    type="password"
                    name="Password"
                    value={formData.Password}
                    onChange={handleChange}
                    className={`form-control ${errors.Password ? "is-invalid" : ""}`}
                    placeholder="Enter password"
                  />
                </div>

                {errors.Password && (
                  <p className="text-danger mt-1">
                    {errors.Password}
                  </p>
                )}

                {/* Mobile */}
                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    name="Mobile_Number"
                    value={formData.Mobile_Number}
                    onChange={handleChange}
                    className={`form-control ${errors.Mobile_Number ? "is-invalid" : ""}`}
                    placeholder="Enter mobile number"
                  />
                </div>

                {errors.Mobile_Number && (
                  <p className="text-danger mt-1">
                    {errors.Mobile_Number}
                  </p>
                )}

                <button type="submit" className="btn btn-primary w-100 fw-semibold py-2">
                  Register Now
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>



  );
};

export default RegistrationForm;
