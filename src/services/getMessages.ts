import axios from "axios";

const getMessages = async (sessionId: string) => {
  try {
    const response = await axios.get(
      `http://localhost:8080/api/v1/messages/${sessionId}`
    );
    return response.data.data.messages;
  } catch (error) {
    console.error("Failed to fetch sessions: ", error);
    return [];
  }
};

export default getMessages;
