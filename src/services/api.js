import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  // you can add headers here if needed
});

export const login = (data) => API.post('/auth/login', data);
export const signup = (data) => API.post('/auth/signup', data);
export const uploadResume = (formData) =>
  API.post('/resume/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
export const getJobMatches = () => API.get('/jobs/matches');
export default API;
