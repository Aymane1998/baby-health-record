import axios from "axios";

export type Patient = {
  id: number;
  first_name: string;
  last_name: string;
  birth_date: string;
  created_at?: string;
};

export type CreatePatientInput = {
  first_name: string;
  last_name: string;
  birth_date: string;
};

const API_URL = import.meta.env.VITE_API_URL;
export const getPatients = async () => {
  const response = await axios.get(`${API_URL}/patients`);
  if (response.status !== 200) {
    throw new Error("Failed to fetch patients");
  }
  return response.data as Patient[];
};
