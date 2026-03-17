import api from "../utils/axios";

export const getDoctorQueue = async () => {
  const res = await api.get("/doctor/queue");
  return res.data;
};

export const addPrescription = async (appointmentId, data) => {
  const res = await api.post(`/prescriptions/${appointmentId}`, data);
  return res.data;
};

export const addReport = async (appointmentId, data) => {
  const res = await api.post(`/reports/${appointmentId}`, data);
  return res.data;
};