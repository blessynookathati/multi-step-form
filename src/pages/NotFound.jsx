import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container">
      <div className="success">

        <h1 style={{color:"#ef4444"}}>
          404
        </h1>

        <h2>Page Not Found</h2>

        <p>
          The page you're looking for doesn't exist.
        </p>

        <br />

        <Link to="/">
          <button>
            Go Home
          </button>
        </Link>

      </div>
    </div>
  );
}

export default NotFound;