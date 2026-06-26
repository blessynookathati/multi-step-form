function ProgressBar({ step }) {
  return (
    <>
      <h3>Step {step} of 3</h3>

      <div className="progress">
        <div
          className="progress-bar"
          style={{
            width: `${(step / 3) * 100}%`,
          }}
        ></div>
      </div>
    </>
  );
}

export default ProgressBar;