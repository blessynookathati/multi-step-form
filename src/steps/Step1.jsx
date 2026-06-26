import { useState } from "react";
import { useFormData } from "../context/FormContext";
import { checkEmailExists } from "../services/api";

function Step1({ nextStep }) {
  const { formData, updateFormData } = useFormData();

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState("");

  const validate = () => {
    let newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First Name is required";
    } else if (
      formData.firstName.length < 2 ||
      formData.firstName.length > 50
    ) {
      newErrors.firstName =
        "First Name must be between 2 and 50 characters";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last Name is required";
    } else if (
      formData.lastName.length < 2 ||
      formData.lastName.length > 50
    ) {
      newErrors.lastName =
        "Last Name must be between 2 and 50 characters";
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleNext = async () => {
    if (!validate()) return;

    setLoading(true);

    try {
      const exists = await checkEmailExists(
        formData.email
      );

      setLoading(false);

      if (exists) {
        setEmailError(
          "Email already registered"
        );
        return;
      }

      setEmailError("");
      nextStep();
    } catch (error) {
      console.error(
        "API Error:",
        error
      );

      setLoading(false);

      setEmailError(
        "Unable to verify email. Please try again."
      );
    }
  };

  return (
    <div>
      <h2>Personal Information</h2>

      <div className="form-group">
        <label>First Name</label>

        <input
          type="text"
          value={formData.firstName}
          onChange={(e) =>
            updateFormData({
              firstName: e.target.value,
            })
          }
        />

        {errors.firstName && (
          <p className="error">
            {errors.firstName}
          </p>
        )}
      </div>

      <div className="form-group">
        <label>Last Name</label>

        <input
          type="text"
          value={formData.lastName}
          onChange={(e) =>
            updateFormData({
              lastName: e.target.value,
            })
          }
        />

        {errors.lastName && (
          <p className="error">
            {errors.lastName}
          </p>
        )}
      </div>

      <div className="form-group">
        <label>Email</label>

        <input
          type="email"
          value={formData.email}
          onChange={(e) =>
            updateFormData({
              email: e.target.value,
            })
          }
        />

        {emailError && (
          <p className="error">
            {emailError}
          </p>
        )}

        {errors.email && (
          <p className="error">
            {errors.email}
          </p>
        )}
      </div>

      <button
        className="next-btn"
        onClick={handleNext}
        disabled={loading}
      >
        {loading
          ? "Checking..."
          : "Next →"}
      </button>
    </div>
  );
}

export default Step1;