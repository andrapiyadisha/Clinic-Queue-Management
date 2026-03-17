import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

function Navbar() {

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">

      <Link className="navbar-brand fw-bold" to="/dashboard">
        Clinic System
      </Link>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarNav">

        <ul className="navbar-nav me-auto">

          <li className="nav-item">
            <Link className="nav-link" to="/dashboard">
              Dashboard
            </Link>
          </li>


          {user?.role === "admin" && (
            <li className="nav-item">
              <Link className="nav-link" to="/admin">
                AddUsers
              </Link>
            </li>
          )}

          {user?.role === "patient" && (
            <li className="nav-item">
              <Link className="nav-link" to="/appointments">
                Appointments
              </Link>
            </li>
          )}

          {user?.role === "receptionist" && (
            <li className="nav-item">
              <Link className="nav-link" to="/queue">
                Queue
              </Link>
            </li>
          )}

          {user?.role === "doctor" && (
            <li className="nav-item">
              <Link className="nav-link" to="/doctor">
                Doctor Panel
              </Link>
            </li>
          )}

        </ul>

        <div className="d-flex align-items-center gap-3">

          <span className="text-white">
            {user?.name}
          </span>

          <button
            className="btn btn-danger btn-sm"
            onClick={() => {
              logout();
              navigate("/login");
            }}
          >
            Logout
          </button>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;