import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { getAppointmentById } from "../services/appointmentService";

function AppointmentDetails() {

  const { id } = useParams();
  const [appointment, setAppointment] = useState(null);

  useEffect(() => {
    fetchDetails();
  }, []);

  const fetchDetails = async () => {
    try {
      const res = await getAppointmentById(id);
      setAppointment(res);
    } catch (err) {
      console.log(err);
    }
  };

  if (!appointment) {
    return <div className="text-center mt-5">Loading...</div>;
  }

  return (
    <>
      <Navbar />

      <div className="container-fluid px-4">

        <div className="card shadow p-4">

          <h3 className="mb-4">Appointment Details</h3>

          <p><strong>ID:</strong> {appointment.id}</p>

          <p>
            <strong>Date:</strong>{" "}
            {new Date(appointment.appointmentDate).toLocaleDateString("en-GB")}
          </p>

          <p><strong>Time Slot:</strong> {appointment.timeSlot}</p>

          <p><strong>Status:</strong> {appointment.status}</p>

          <p>
            <strong>Token:</strong>{" "}
            {appointment.queueEntry?.tokenNumber || "-"}
          </p>

          <hr />

          <h5>Patient Info</h5>
          <p>
            {appointment.queueEntry?.appointment?.patient?.name}
          </p>

        </div>

      </div>
    </>
  );
}

export default AppointmentDetails;