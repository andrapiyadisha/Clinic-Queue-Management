import api from "../utils/axios";

export const getQueue = async (date) => {
  const res = await api.get(`/queue?date=${date}`);
  return res.data;
};

export const updateQueueStatus = async (id, status) => {
  const res = await api.patch(`/queue/${id}`, {
    status: status
  });
  return res.data;
};