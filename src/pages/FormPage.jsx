import { useState } from "react";

import ProgressBar from "../components/ProgressBar";

import Step1 from "../steps/Step1";
import Step2 from "../steps/Step2";
import Step3 from "../steps/Step3";
import { useNavigate } from "react-router-dom";

function FormPage() {
  const [step, setStep] = useState(1);

  const nextStep = () => {
    setStep((prev) => prev + 1);
  };
  const prevStep = () => {
  setStep((prev) => prev - 1);
};
const navigate = useNavigate();
const submitForm = () => {
  navigate("/confirmation");
};

 return (
  <div className="container">
    <h1>Multi-Step Form</h1>

    <ProgressBar step={step} />

    {step === 1 && <Step1 nextStep={nextStep} />}
    {step === 2 && (
      <Step2
        nextStep={nextStep}
        prevStep={prevStep}
      />
    )}
    {step === 3 && (
      <Step3
        prevStep={prevStep}
        submitForm={submitForm}
      />
    )}
  </div>
);
}

export default FormPage;