import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Prescriptions from "./pages/Prescriptions";
import Reports from "./pages/Reports";
import Appointments from "./pages/Appointments";
import DoctorQueue from "./pages/DoctorQueue";
import AdminUsers from "./pages/AdminUsers";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import AppointmentDetails from "./pages/AppointmentDetails";
import Queue from "./pages/Queue";

function App() {

  return (
    <AuthProvider>

      <BrowserRouter>

        <Routes>

          <Route path="/login" element={<Login />} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminUsers />
              </ProtectedRoute>
            }
          />

          <Route
            path="/appointments"
            element={
              <ProtectedRoute allowedRoles={["patient"]}>
                <Appointments />
              </ProtectedRoute>
            }
          />

          <Route
            path="/appointments/:id"
            element={
              <ProtectedRoute allowedRoles={["patient"]}>
                <AppointmentDetails />
              </ProtectedRoute>
            }
          />

          <Route
            path="/queue"
            element={
              <ProtectedRoute allowedRoles={["receptionist"]}>
                <Queue />
              </ProtectedRoute>
            }
          />
          <Route
            path="/doctor"
            element={
              <ProtectedRoute allowedRoles={["doctor"]}>
                <DoctorQueue />
              </ProtectedRoute>
            }
          />

          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/prescriptions" element={<Prescriptions />} />
          <Route path="/reports" element={<Reports />} />

        </Routes>

      </BrowserRouter>

    </AuthProvider>
  );
}

export default App;