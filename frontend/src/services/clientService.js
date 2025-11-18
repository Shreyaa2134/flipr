import axios from 'axios';

const API_URL = 'https://flipr-dusky.vercel.app/api/clients';

export const fetchClients = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const createClient = async (clientData) => {
  const response = await axios.post(API_URL, clientData);
  return response.data;
};
