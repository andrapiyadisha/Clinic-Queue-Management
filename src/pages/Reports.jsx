import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../utils/axios";

function Reports() {

  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await api.get("/reports/my");
    setData(res.data);
  };

  return (
    <>
      <Navbar />

      <div className="container-fluid px-4 mt-4">

        <h3>My Reports</h3>

        <table className="table mt-3">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Diagnosis</th>
              <th>Remarks</th>
            </tr>
          </thead>

          <tbody>
            {data.map((r) => (
              <tr key={r.id}>
                <td>{r.id}</td>
                <td>{r.diagnosis}</td>
                <td>{r.remarks}</td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </>
  );
}

export default Reports;