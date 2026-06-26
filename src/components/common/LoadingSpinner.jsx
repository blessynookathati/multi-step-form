import "./LoadingSpinner.css";

function LoadingSpinner() {
  return (
    <div className="loader-container">
      <div className="loader"></div>
      <p>Loading...</p>
    </div>
  );
}

export default LoadingSpinner;