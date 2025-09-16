import axios from "axios";

const getSessionId = async (query: string) => {
  try {
    const reqOptions = {
      url: "http://localhost:8080/api/v1/chat",
      method: "POST",
      data: JSON.stringify({
        query,
      }),
    };

    const response = await axios.request(reqOptions);
    return response.data.sessionId;
  } catch (error) {
    console.error("Failed to get chat id: ", error);
    return null;
  }
};

export default getSessionId;
