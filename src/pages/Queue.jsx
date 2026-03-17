import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import {
  getQueue,
  updateQueueStatus
} from "../services/queueService";

function Queue() {

  const [queue, setQueue] = useState([]);
  const [date, setDate] = useState("");

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    setDate(today);
    fetchQueue(today);
  }, []);

  const fetchQueue = async (selectedDate) => {
    try {
      const res = await getQueue(selectedDate);

      console.log("Queue:", res);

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

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateQueueStatus(id, newStatus);
      alert("Status Updated");
      fetchQueue(date);
    } catch (err) {
      console.log(err.response?.data);
      alert("Update failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="container mt-4">

        <div className="card shadow p-4">

          <h4 className="mb-3">Queue Management</h4>

          <div className="mb-3">
            <input
              type="date"
              className="form-control w-25"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                fetchQueue(e.target.value);
              }}
            />
          </div>

          <table className="table table-bordered table-hover">

            <thead className="table-dark">
              <tr>
                <th>Token</th>
                <th>Patient</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {queue.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center">
                    No queue data
                  </td>
                </tr>
              ) : (
                queue.map((q) => (
                  <tr key={q.id}>

                    <td>{q.tokenNumber}</td>

                    <td>
                      {q.appointment?.patient?.name || "-"}
                    </td>

                    <td>
                      <span className={`badge ${
                        q.status === "waiting"
                          ? "bg-warning"
                          : q.status === "in_progress"
                          ? "bg-primary"
                          : q.status === "done"
                          ? "bg-success"
                          : "bg-secondary"
                      }`}>
                        {q.status}
                      </span>
                    </td>

                    <td>

                      {q.status === "waiting" && (
                        <>
                          <button
                            className="btn btn-sm btn-primary me-2"
                            onClick={() =>
                                handleStatusChange(q.id, "in-progress")
                            }
                            >
                            Start
                          </button>

                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() =>
                              handleStatusChange(q.id, "skipped")
                            }
                          >
                            Skip
                          </button>
                        </>
                      )}

                      {q.status === "in_progress" && (
                        <button
                          className="btn btn-sm btn-success"
                          onClick={() =>
                            handleStatusChange(q.id, "done")
                          }
                        >
                          Done
                        </button>
                      )}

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

export default Queue;