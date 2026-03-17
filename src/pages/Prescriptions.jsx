import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../utils/axios";

function Prescriptions() {

  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await api.get("/prescriptions/my");
    setData(res.data);
  };

  return (
    <>
      <Navbar />

      <div className="container-fluid px-4 mt-4">

        <h3>My Prescriptions</h3>

        <table className="table mt-3">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Medicines</th>
              <th>Notes</th>
            </tr>
          </thead>

          <tbody>
            {data.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>
                  {p.medicines.map((m, i) => (
                    <div key={i}>
                      {m.name} ({m.dosage})
                    </div>
                  ))}
                </td>
                <td>{p.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </>
  );
}

export default Prescriptions;