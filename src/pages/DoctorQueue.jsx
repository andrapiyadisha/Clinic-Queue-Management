import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import {
  getDoctorQueue,
  addPrescription,
  addReport
} from "../services/doctorService";

function DoctorQueue() {

  const [queue, setQueue] = useState([]);
  const [selected, setSelected] = useState(null);

  const [medicine, setMedicine] = useState("");
  const [notes, setNotes] = useState("");

  const [diagnosis, setDiagnosis] = useState("");

  useEffect(() => {
    fetchQueue();
  }, []);

  const fetchQueue = async () => {
    try {
      const res = await getDoctorQueue();

      if (Array.isArray(res)) {
        setQueue(res);
      } else if (res?.data) {
        setQueue(res.data);
      } else {
        setQueue([]);
      }

    } catch (err) {
      console.log(err);
      setQueue([]);
    }
  };

  const handlePrescription = async () => {
  try {

    await addPrescription(selected.appointmentId, {
      medicines: [
        {
          name: medicine,        
          dosage: "500mg",       
          duration: "5 days"    
        }
      ],
      notes: notes
    });

    alert("Prescription Added");

    setMedicine("");
    setNotes("");
    setSelected(null);

  } catch (err) {
    console.log("ERROR:", err.response?.data);
    alert(err.response?.data?.error || "Error adding prescription");
  }
};

  const handleReport = async () => {
    try {
      await addReport(selected.appointmentId, {
        diagnosis: diagnosis
      });

      alert("Report Added");
      setDiagnosis("");
      setSelected(null);

    } catch (err) {
      console.log(err.response?.data);
      alert("Error adding report");
    }
  };

  return (
    <>
      <Navbar />

      <div className="container-fluid px-4">

        <div className="card shadow p-4">

          <h4 className="mb-3">Doctor Queue</h4>

          <table className="table table-bordered">

            <thead className="table-dark">
              <tr>
                <th>Token</th>
                <th>Patient</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {queue.length === 0 ? (
                <tr>
                  <td colSpan="3" className="text-center">
                    No patients
                  </td>
                </tr>
              ) : (
                queue.map((q) => (
                  <tr key={q.id}>

                    <td>{q.tokenNumber}</td>

                    <td>{q.patientName || "-"}</td>

                    <td>
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() => setSelected(q)}
                      >
                        Treat
                      </button>
                    </td>

                  </tr>
                ))
              )}

            </tbody>

          </table>

        </div>

        {selected && (
          <div className="card shadow p-4 mt-4">

            <h5>Patient Treatment</h5>

            <input
              type="text"
              placeholder="Medicine"
              className="form-control mb-2"
              value={medicine}
              onChange={(e) => setMedicine(e.target.value)}
            />

            <input
              type="text"
              placeholder="Notes"
              className="form-control mb-2"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />

            <button
              className="btn btn-success me-2"
              onClick={handlePrescription}
            >
              Add Prescription
            </button>

            <input
              type="text"
              placeholder="Diagnosis"
              className="form-control mt-3 mb-2"
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
            />

            <button
              className="btn btn-warning"
              onClick={handleReport}
            >
              Add Report
            </button>

          </div>
        )}

      </div>
    </>
  );
}

export default DoctorQueue;