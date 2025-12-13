import axios from "axios";

const api = axios.create({
  baseURL: "https://app-stakeholder360-backend-gfdabpavd8avdshm.centralus-01.azurewebsites.net",
});

export default api;
