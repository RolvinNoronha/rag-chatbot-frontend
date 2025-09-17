import axios from "axios";

const getResponse = async (id: string, query: string) => {
  const data = JSON.stringify({
    sessionId: id,
    message: query,
  });

  const baseUrl = import.meta.env.VITE_BASE_URL;

  const config = {
    method: "POST",
    url: `${baseUrl}/api/v1/stream-chat`,
    headers: {
      "Content-Type": "application/json",
    },
    data: data,
  };

  try {
    const response = await axios.request(config);
    return response.data.data.result;
  } catch (error) {
    console.error("Failed to get bot response: ", error);
    return null;
  }
};

export default getResponse;
