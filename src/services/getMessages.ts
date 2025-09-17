import axios from "axios";

const getMessages = async (sessionId: string) => {
  try {
    const baseUrl = import.meta.env.VITE_BASE_URL;

    const response = await axios.get(`${baseUrl}/api/v1/messages/${sessionId}`);
    return response.data.data.messages;
  } catch (error) {
    console.error("Failed to fetch sessions: ", error);
    return [];
  }
};

export default getMessages;
