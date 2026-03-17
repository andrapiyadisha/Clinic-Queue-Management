import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Dashboard() {

  const { user } = useAuth();
  const navigate = useNavigate();

  return (

    <>
      <Navbar />

      <div className="container-fluid px-4">

        <h2 className="text-center mb-4">
          Welcome, {user?.name}
        </h2>

        <h4 className="text-center mb-4">Clinic code: STUD-01</h4>

        <div className="row justify-content-center">


          {user?.role === "patient" && (
            <>
                <div className="col-md-3">
                <div className="card shadow text-center p-4 h-100">

                    <h5>Book Appointment</h5>

                    <button
                    className="btn btn-primary mt-3"
                    onClick={() => navigate("/appointments")}
                    >
                    Book Now
                    </button>

                </div>
                </div>

                <div className="col-md-3">
                <div className="card shadow text-center p-4 h-100">

                    <h5>My Appointments</h5>

                    <button
                    className="btn btn-info mt-3"
                    onClick={() => navigate("/appointments")}
                    >
                    View
                    </button>

                </div>
                </div>

                <div className="col-md-3">
                <div className="card shadow text-center p-4 h-100">

                    <h5>Prescriptions</h5>

                    <button
                    className="btn btn-success mt-3"
                    onClick={() => navigate("/prescriptions")}
                    >
                    View
                    </button>

                </div>
                </div>

                <div className="col-md-3">
                <div className="card shadow text-center p-4 h-100">

                    <h5>Reports</h5>

                    <button
                    className="btn btn-warning mt-3"
                    onClick={() => navigate("/reports")}
                    >
                    View
                    </button>

                </div>
                </div>
            </>
            )}

          {user?.role === "receptionist" && (
            <div className="col-md-4">
              <div className="card shadow text-center p-4">

                <h4>Queue</h4>

                <button
                  className="btn btn-warning mt-3"
                  onClick={() => navigate("/queue")}
                >
                  Manage Queue
                </button>

              </div>
            </div>
          )}

          {user?.role === "doctor" && (
            <div className="col-md-4">
              <div className="card shadow text-center p-4">

                <h4>Doctor Panel</h4>

                <button
                  className="btn btn-success mt-3"
                  onClick={() => navigate("/doctor")}
                >
                  View Patients
                </button>

              </div>
            </div>
          )}

        </div>

      </div>
    </>
  );
}

export default Dashboard;