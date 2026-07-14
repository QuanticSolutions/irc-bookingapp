import axios from 'axios';

const BASE_URL = 'https://bookingbackend.quanticsols.com';
const NOTIFY_BASE_URL = 'https://notif.quanticsols.com';

export const getPricingTiers = async () => {
  const response = await axios.get(`${BASE_URL}/pricing_tiers`);
  return response.data;
};

export const getPricingTier = async (id) => {
  const response = await axios.get(`${BASE_URL}/pricing_tiers/${id}`);
  return response.data;
};

export const createPricingTier = async (data) => {
  const response = await axios.post(`${BASE_URL}/pricing_tiers`, data);
  return response.data;
};

export const updatePricingTier = async (id, data) => {
  const response = await axios.put(`${BASE_URL}/pricing_tiers/${id}`, data);
  return response.data;
};

export const deletePricingTier = async (id) => {
  const response = await axios.delete(`${BASE_URL}/pricing_tiers/${id}`);
  return response.data;
};

export const getVenues = async () => {
  const token = localStorage.getItem("token");
  const response = await axios.get(`${BASE_URL}/venues`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return response.data;
};

export const getVenue = async (id) => {
  const response = await axios.get(`${BASE_URL}/venues/${id}`);
  return response.data;
};

export const createVenue = async (data) => {
  const response = await axios.post(`${BASE_URL}/venues`, data);
  return response.data;
};

export const updateVenue = async (id, data) => {
  const response = await axios.put(`${BASE_URL}/venues/${id}`, data);
  return response.data;
};

export const deleteVenue = async (id) => {
  const response = await axios.delete(`${BASE_URL}/venues/${id}`);
  return response.data;
};

export const getUsers = async () => {
  const response = await axios.get(`${BASE_URL}/users`);
  return response.data;
};

export const getUser = async (id) => {
  const response = await axios.get(`${BASE_URL}/users/${id}`);
  return response.data;
};

export const createUser = async (data) => {
  const response = await axios.post(`${BASE_URL}/users`, data);
  return response.data;
};

export const updateUser = async (id, data) => {
  const response = await axios.put(`${BASE_URL}/users/${id}`, data);
  return response.data;
};

export const deleteUser = async (id) => {
  try {
    const response = await axios.delete(`${BASE_URL}/users/${id}`);
    return response.data;
  }
  catch (error) {
    console.log(error.message);
  }
};

export const getEvents = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/events`);
    return response.data;
  }
  catch (error) {
    console.log(error);
  }
};

export const getMonthlyEvents = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/events/stats/monthly`);
    console.log(response.data);
    return response.data;
  }
  catch (error) {
    console.log(error);
  }
};

export const getEvent = async (id) => {
  try {
    const response = await axios.get(`${BASE_URL}/events/${id}`);
    return response.data;
  }
  catch (error) {
    console.log(error);
  }
};

export const createEvent = async (data) => {
  const response = await axios.post(`${BASE_URL}/events`, data);
  return response.data;
};

export const updateEvent = async (id, data) => {
  const response = await axios.put(`${BASE_URL}/events/${id}`, data);
  return response.data;
};

export const deleteEvent = async (id) => {
  const response = await axios.patch(`${BASE_URL}/events/${id}`, { is_canceled: 1 });
  return response.data;
};

export const login = async (data) => {
  try {
    const response = await axios.post(`${BASE_URL}/auth/login`, data);
    if (response.data) {
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role", response.data.role);
      localStorage.setItem("username", response.data.userName);
    }
    return response;
  }
  catch (error) {
    console.log(error)
    return error.response;
  }
};

export const logout = () => {
  localStorage.clear();
  window.location.href = '/session/signin';
}

export const getDiscounts = async () => {
  const response = await axios.get(`${BASE_URL}/discounts`);
  return response.data;
};

export const getDiscount = async (id) => {
  const response = await axios.get(`${BASE_URL}/discounts/${id}`);
  return response.data;
};

export const createDiscounts = async (data) => {
  const response = await axios.post(`${BASE_URL}/discounts`, data);
  return response.data;
};

export const updateDiscount = async (id, data) => {
  const response = await axios.put(`${BASE_URL}/discounts/${id}`, data);
  return response.data;
};

export const deleteDiscount = async (id) => {
  const response = await axios.delete(`${BASE_URL}/discounts/${id}`);
  return response.data;
};

export const getEventDiscounts = async () => {
  const response = await axios.get(`${BASE_URL}/event_discounts`);
  return response.data;
};

export const getEventDiscount = async (id) => {
  const response = await axios.get(`${BASE_URL}/event_discounts/${id}`);
  return response.data;
};

export const createEventDiscounts = async (data) => {
  const response = await axios.post(`${BASE_URL}/event_discounts`, data);
  return response.data;
};

export const updateEventDiscount = async (id, data) => {
  const response = await axios.put(`${BASE_URL}/event_discounts/${id}`, data);
  return response.data;
};

export const deleteEventDiscount = async (id) => {
  const response = await axios.delete(`${BASE_URL}/event_discounts/${id}`);
  return response.data;
};

export const getPayment = async (id) => {
  const response = await axios.get(`${BASE_URL}/payments/${id}`);
  return response.data;
};

export const getPayments = async (id) => {
  const response = await axios.get(`${BASE_URL}/payments/`);
  return response.data;
};

export const createPayments = async (data) => {
  const response = await axios.post(`${BASE_URL}/payments/`, data);
  return response.data;
};

export const getMonthlyPayments = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/payments/stats/monthly`);
    return response.data;
  }
  catch (error) {
    console.log(error);
  }
};

export const getEventDistribution = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/events/stats/distribution`);
    return response.data;
  }
  catch (error) {
    console.log(error);
  }
};

export const getDonations = async (id) => {
  const url = id ? `${BASE_URL}/donations/${id}` : `${BASE_URL}/donations`;
  const response = await axios.get(url);
  return response.data;
};

export const createDonation = async (data) => {
  const response = await axios.post(`${BASE_URL}/donations`, data);
  console.log(response)
  return response.data;
};

export const updateDonation = async (id, data) => {
  const response = await axios.put(`${BASE_URL}/donations/${id}`, data);
  return response.data;
};

export const deleteDonation = async (id) => {
  const response = await axios.delete(`${BASE_URL}/donations/${id}`);
  return response.data;
};

export const createNotification = async (data) => {
  try {
    const response = await axios.post(`${NOTIFY_BASE_URL}`, data);
    return response.data;
  } catch (error) {
    console.error("Error creating notification:", error.response?.data || error.message);
    throw error;
  }
};

export const updateNotification = async (notif_id) => {
  try {
    const response = await axios.put(`${NOTIFY_BASE_URL}`, { id: notif_id });
    return response.data;
  } catch (error) {
    console.error("Error creating notification:", error.response?.data || error.message);
    throw error;
  }
};

export const deleteNotification = async (notif_id) => {
  try {
    const response = await axios.request({
      url: NOTIFY_BASE_URL,
      method: 'delete',
      data: { id: notif_id }
    });
    return response.data;
  } catch (error) {
    console.error("Error deleting notification:", error.response?.data || error.message);
    throw error;
  }
};

export const getAllNotifications = async () => {
  try {
    const response = await axios.get(`${NOTIFY_BASE_URL}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching notifications:", error);
    throw error;
  }
};

export const getDonors = async () => {
  const response = await axios.get(`${BASE_URL}/donors`);
  return response.data;
};

export const getDonor = async (id) => {
  const response = await axios.get(`${BASE_URL}/donors/${id}`);
  return response.data;
};

export const createDonor = async (data) => {
  const response = await axios.post(`${BASE_URL}/donors`, data);
  return response.data;
};

export const updateDonor = async (id, data) => {
  const response = await axios.put(`${BASE_URL}/donors/${id}`, data);
  return response.data;
};

export const deleteDonor = async (id) => {
  const response = await axios.delete(`${BASE_URL}/donors/${id}`);
  return response.data;
};

export const getRole = () => localStorage.getItem("role");
export const isAuthenticated = () => !!localStorage.getItem("token");
export const getUsername = () => localStorage.getItem("username");

