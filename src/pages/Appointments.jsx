import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import {
  getMyAppointments,
  bookAppointment
} from "../services/appointmentService";
import { useNavigate } from "react-router-dom";

function Appointments() {

  const [appointments, setAppointments] = useState([]);
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");

  useEffect(() => {
    fetchAppointments();
  }, []);
  
  const navigate =  useNavigate();
  const fetchAppointments = async () => {
    try {
      const res = await getMyAppointments();

      console.log("Appointments:", res);

      if (Array.isArray(res)) {
        setAppointments(res);
      } else if (res?.data) {
        setAppointments(res.data);
      } else {
        setAppointments([]);
      }

    } catch (err) {
      console.log(err);
      setAppointments([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      if (!date || !timeSlot) {
        alert("Please select date and time");
        return;
      }

      const formattedDate = new Date(date).toISOString().split("T")[0];

      const start = timeSlot;
      const endTime = new Date(`1970-01-01T${timeSlot}:00`);
      endTime.setMinutes(endTime.getMinutes() + 15);
      const end = endTime.toTimeString().slice(0, 5);

      const slot = `${start}-${end}`;

      await bookAppointment({
        appointmentDate: formattedDate,
        timeSlot: slot
      });

      alert("Appointment Booked");

      setDate("");
      setTimeSlot("");

      fetchAppointments();

    } catch (err) {
      console.log("ERROR:", err.response?.data);
      alert(err.response?.data?.error || "Error");
    }
  };

  return (
    <>
      <Navbar />

      <div className="container-fluid px-4">
        <div className="card shadow p-4 mb-4">
          <h4 className="mb-3">Book Appointment</h4>

          <form onSubmit={handleSubmit}>
            <div className="row">

              <div className="col-md-5">
                <input
                  type="date"
                  className="form-control"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>

              <div className="col-md-5">
                <input
                  type="time"
                  className="form-control"
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                />
              </div>

              <div className="col-md-2">
                <button className="btn btn-primary w-100">
                  Book
                </button>
              </div>

            </div>
          </form>
        </div>

        <div className="card shadow p-4">
          <h4 className="mb-3">My Appointments</h4>

          <table className="table table-bordered table-hover">

            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Date</th>
                <th>Status</th>
                <th>Token</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {appointments.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center">
                    No appointments found
                  </td>
                </tr>
              ) : (
                appointments.map((a) => (
                  <tr key={a.id}>

                    <td>{a.id}</td>

                    <td>
                      {new Date(a.appointmentDate).toLocaleDateString("en-GB")}
                    </td>

                    <td>
                      <span className={`badge ${
                        a.status === "queued"
                          ? "bg-warning"
                          : a.status === "done"
                          ? "bg-success"
                          : "bg-secondary"
                      }`}>
                        {a.status}
                      </span>
                    </td>

                    <td>
                      {a.queueEntry?.tokenNumber || "-"}
                    </td>

                    <td>
                        <button
                            className="btn btn-sm btn-info"
                            onClick={() => navigate(`/appointments/${a.id}`)}
                        >
                            View
                        </button>
                    </td>

                  </tr>
                ))
              )}

            </tbody>

          </table>

        </div>

      </div>
    </>
  );
}

export default Appointments;