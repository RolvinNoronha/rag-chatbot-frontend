import axios from "axios";

const getSessionId = async (sessionId: string, input: string) => {
  try {
    const reqOptions = {
      url: "http://localhost:8080/api/v1/chat",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      data: JSON.stringify({
        sessionId: sessionId,
        message: input,
      }),
    };

    const response = await axios.request(reqOptions);
    return response.data.data.sessionId;
  } catch (error) {
    console.error("Failed to get chat id: ", error);
    return null;
  }
};

export default getSessionId;
