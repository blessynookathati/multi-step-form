import { Link } from "react-router-dom";

function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f4f7fb",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "40px",
          borderRadius: "16px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          textAlign: "center",
        }}
      >
        <h1>Multi-Step Form</h1>

        <p style={{ margin: "20px 0" }}>
          Accessible Multi-Step Registration Form
        </p>

        <Link to="/form">
          <button
            style={{
              padding: "12px 25px",
              border: "none",
              borderRadius: "8px",
              background: "#2563eb",
              color: "white",
              cursor: "pointer",
            }}
          >
            Start Form
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Home;