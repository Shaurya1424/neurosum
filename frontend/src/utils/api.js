import axios from "axios";

const BASE_URL = "http://localhost:8000/api";

export const summarizeText = async (payload) => {
  const response = await axios.post(`${BASE_URL}/summarize`, payload);
  return response.data;
};

export const summarizeURL = async (url, mode, model) => {
  const form = new FormData();
  form.append("url", url);
  form.append("mode", mode);
  form.append("model", model);
  const response = await axios.post(`${BASE_URL}/summarize/url`, form);
  return response.data;
};

export const summarizeFile = async (file, mode, model) => {
  const form = new FormData();
  form.append("file", file);
  form.append("mode", mode);
  form.append("model", model);
  const response = await axios.post(`${BASE_URL}/summarize/file`, form);
  return response.data;
};
