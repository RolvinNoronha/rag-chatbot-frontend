import axios from "axios";

const getSessions = async () => {
  try {
    const baseUrl = import.meta.env.VITE_BASE_URL;
    const response = await axios.get(`${baseUrl}/api/v1/sessions`);
    return response.data.data.sessions;
  } catch (error) {
    console.error("Failed to fetch sessions: ", error);
    return [];
  }
};

export default getSessions;
