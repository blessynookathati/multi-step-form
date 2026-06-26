import { useState } from "react";
import { useFormData } from "../context/FormContext";

function Step2({ nextStep, prevStep }) {
  const { formData, updateFormData } = useFormData();

  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};

    if (!formData.isEmployed) {
      newErrors.isEmployed =
        "Please select employment status";
    }

    if (
      formData.isEmployed === "Yes" &&
      !formData.companyName.trim()
    ) {
      newErrors.companyName =
        "Company Name is required";
    }

    if (
      formData.isEmployed === "Yes" &&
      formData.companyName.length < 2
    ) {
      newErrors.companyName =
        "Minimum 2 characters required";
    }

    if (
      formData.jobTitle &&
      formData.jobTitle.length < 2
    ) {
      newErrors.jobTitle =
        "Minimum 2 characters required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      nextStep();
    }
  };

  return (
    <div>
      <h2>Employment Information</h2>

      <div className="form-group">
        <label>Are you employed?</label>

        <select
          value={formData.isEmployed}
          onChange={(e) =>
            updateFormData({
              isEmployed: e.target.value,
            })
          }
        >
          <option value="">
            Select
          </option>

          <option value="Yes">
            Yes
          </option>

          <option value="No">
            No
          </option>
        </select>

        {errors.isEmployed && (
          <p className="error">
            {errors.isEmployed}
          </p>
        )}
      </div>

      {formData.isEmployed === "Yes" && (
        <>
          <div className="form-group">
            <label>
              Company Name
            </label>

            <input
              type="text"
              value={formData.companyName}
              onChange={(e) =>
                updateFormData({
                  companyName:
                    e.target.value,
                })
              }
            />

            {errors.companyName && (
              <p className="error">
                {errors.companyName}
              </p>
            )}
          </div>

          <div className="form-group">
            <label>Job Title</label>

            <input
              type="text"
              value={formData.jobTitle}
              onChange={(e) =>
                updateFormData({
                  jobTitle:
                    e.target.value,
                })
              }
            />

            {errors.jobTitle && (
              <p className="error">
                {errors.jobTitle}
              </p>
            )}
          </div>
        </>
      )}

      <div
        style={{
          display: "flex",
          gap: "10px",
        }}
      >
        <button
          className="back-btn"
          onClick={prevStep}
        >
          ← Back
        </button>

        <button
          className="next-btn"
          onClick={handleNext}
        >
          Next →
        </button>
      </div>
    </div>
  );
}

export default Step2;