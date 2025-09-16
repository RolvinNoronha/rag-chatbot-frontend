import axios from "axios";

const getSessions = async () => {
  try {
    const response = await axios.get("http://localhost:8080/api/v1/sessions");
    console.log(response.data);
    return response.data.data.sessions;
  } catch (error) {
    console.error("Failed to fetch sessions: ", error);
    return [];
  }
};

export default getSessions;
