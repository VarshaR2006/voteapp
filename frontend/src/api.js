import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/polls';

export const getPolls = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

export const createPoll = async (pollData) => {
    const response = await axios.post(API_URL, pollData);
    return response.data;
};

export const votePoll = async (id, optionIndex) => {
    const response = await axios.post(`${API_URL}/${id}/vote`, { optionIndex });
    return response.data;
};

export const deletePoll = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};
