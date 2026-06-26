import { useState } from "react";
import { useFormData } from "../context/FormContext";
import { useNavigate } from "react-router-dom";
function Step3({ prevStep, submitForm }) {
  const { formData, updateFormData } =
    useFormData();

  const [error, setError] = useState("");

const [loading, setLoading] = useState(false);
const navigate = useNavigate();

const handleSubmit = async () => {
  setLoading(true);

  await new Promise((resolve) =>
    setTimeout(resolve, 2000)
  );

  setLoading(false);

  navigate("/confirmation");
};

  return (
    <div>
      <h2>Preferences</h2>

      <div className="form-group">
        <label>
          <input
            type="checkbox"
            checked={
              formData.newsletterSubscription
            }
            onChange={(e) =>
              updateFormData({
                newsletterSubscription:
                  e.target.checked,
              })
            }
          />

          Subscribe to Newsletter
        </label>
      </div>

      <div className="form-group">
        <label>
          Preferred Contact Method
        </label>

        <select
          value={
            formData.preferredContactMethod
          }
          onChange={(e) =>
            updateFormData({
              preferredContactMethod:
                e.target.value,
            })
          }
        >
          <option value="">
            Select Method
          </option>

          <option value="Email">
            Email
          </option>

          <option value="Phone">
            Phone
          </option>

          <option value="SMS">
            SMS
          </option>
        </select>

        {error && (
          <p className="error">{error}</p>
        )}
      </div>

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
  onClick={handleSubmit}
  disabled={loading}
>
  {loading ? "Submitting..." : "Submit"}
</button>
      </div>
    </div>
  );
}

export default Step3;