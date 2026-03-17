import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import {
  getClinic,
  getUsers,
  createUser,
  updateUser,
  deleteUser
} from "../services/adminService";

function AdminUsers(){

  const [clinic, setClinic] = useState({});
  const [users, setUsers] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "patient"
  });

  const [editUser, setEditUser] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const clinicData = await getClinic();
    const usersData = await getUsers();

    setClinic(clinicData);
    setUsers(usersData);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editUser) {
      await updateUser(editUser.id, formData);
      alert("User Updated");
    } else {
      await createUser(formData);
      alert("User Created");
    }

    setFormData({ name: "", email: "", password: "", role: "patient" });
    setEditUser(null);
    fetchData();
  };

  const handleEdit = (user) => {
    setEditUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      password: "",
      role: user.role
    });
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure?")) {
      await deleteUser(id);
      fetchData();
    }
  };

  return (
    <>
      <Navbar />

      <div className="container-fluid mt-4 px-4">

        <div className="card shadow p-3 mb-4">

          <h4>{editUser ? "Edit User" : "Create User"}</h4>

          <form onSubmit={handleSubmit}>

            <div className="row">

              <div className="col-md-3">
                <input
                  name="name"
                  value={formData.name}
                  placeholder="Name"
                  className="form-control mb-2"
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-3">
                <input
                  name="email"
                  value={formData.email}
                  placeholder="Email"
                  className="form-control mb-2"
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-3">
                <input
                  name="password"
                  value={formData.password}
                  placeholder="Password"
                  className="form-control mb-2"
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-2">
                <select
                  name="role"
                  value={formData.role}
                  className="form-control mb-2"
                  onChange={handleChange}
                >
                  <option value="patient">Patient</option>
                  <option value="doctor">Doctor</option>
                  <option value="receptionist">Receptionist</option>
                </select>
              </div>

              <div className="col-md-1">
                <button className="btn btn-success w-100">
                  {editUser ? "Update" : "Add"}
                </button>
              </div>

            </div>

          </form>

        </div>

        <div className="card shadow p-3">

          <h4>Users List</h4>

          <table className="table table-bordered table-hover mt-3">

            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {users.map((u) => (
                <tr key={u.id}>

                  <td>{u.id}</td>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>
                    <span className="badge bg-info text-dark">
                      {u.role}
                    </span>
                  </td>

                  <td>

                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => handleEdit(u)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(u.id)}
                    >
                      Delete
                    </button>

                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>
    </>
  );
}

export default AdminUsers;