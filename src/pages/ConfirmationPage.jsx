import { useFormData } from "../context/FormContext";

function ConfirmationPage() {
  const { formData } = useFormData();

  return (
    <div className="container">
      <div className="success">

        <div className="success-icon">
          ✓
        </div>

        <h1>Form Submitted Successfully</h1>

        <p>
          Your registration has been completed successfully.
        </p>

        <div className="summary-card">

          <div className="summary-row">
            <span>First Name</span>
            <strong>{formData.firstName}</strong>
          </div>

          <div className="summary-row">
            <span>Last Name</span>
            <strong>{formData.lastName}</strong>
          </div>

          <div className="summary-row">
            <span>Email</span>
            <strong>{formData.email}</strong>
          </div>

          <div className="summary-row">
            <span>Employment</span>
            <strong>{formData.isEmployed}</strong>
          </div>

          {formData.isEmployed === "Yes" && (
            <>
              <div className="summary-row">
                <span>Company</span>
                <strong>{formData.companyName}</strong>
              </div>

              <div className="summary-row">
                <span>Job Title</span>
                <strong>{formData.jobTitle}</strong>
              </div>
            </>
          )}

          <div className="summary-row">
            <span>Newsletter</span>
            <strong>
              {formData.newsletterSubscription ? "Subscribed" : "Not Subscribed"}
            </strong>
          </div>

          <div className="summary-row">
            <span>Preferred Contact</span>
            <strong>{formData.preferredContactMethod}</strong>
          </div>

        </div>

      </div>
    </div>
  );
}

export default ConfirmationPage;