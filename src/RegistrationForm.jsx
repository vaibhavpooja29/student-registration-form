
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
    <div className="container mt-4">
      <h2 className="mb-4">Student Registration Form</h2>

      <form onSubmit={handleSubmit} noValidate>

        {/* Student Name */}
        <input
          className="form-control mt-3"
          type="text"
          name="Student_Name"
          value={formData.Student_Name}
          onChange={handleChange}
          placeholder="Enter Student Name"
        />

        {errors.Student_Name && (
          <p className="text-danger mt-1">
            {errors.Student_Name}
          </p>
        )}

        {/* Email */}
        <input
          className="form-control mt-3"
          type="email"
          name="Email"
          value={formData.Email}
          onChange={handleChange}
          placeholder="Enter Email"
        />

        {errors.Email && (
          <p className="text-danger mt-1">
            {errors.Email}
          </p>
        )}

        {/* Password */}
        <input
          className="form-control mt-3"
          type="password"
          name="Password"
          value={formData.Password}
          onChange={handleChange}
          placeholder="Enter Password"
        />

        {errors.Password && (
          <p className="text-danger mt-1">
            {errors.Password}
          </p>
        )}

        {/* Mobile Number */}
        <input
          className="form-control mt-3"
          type="tel"
          name="Mobile_Number"
          value={formData.Mobile_Number}
          onChange={handleChange}
          placeholder="Enter Mobile Number"
        />

        {errors.Mobile_Number && (
          <p className="text-danger mt-1">
            {errors.Mobile_Number}
          </p>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className="btn btn-primary mt-4"
        >
          Register
        </button>

      </form>
    </div>
  );
};

export default RegistrationForm;
