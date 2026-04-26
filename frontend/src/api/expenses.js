import axios from 'axios';

const BASE_URL = '/api/expenses';

export const getExpenses = (params = {}) => {
  return axios.get(`${BASE_URL}/`, { params });
};

export const getExpense = (id) => {
  return axios.get(`${BASE_URL}/${id}/`);
};

export const createExpense = (data) => {
  return axios.post(`${BASE_URL}/`, data);
};

export const updateExpense = (id, data) => {
  return axios.put(`${BASE_URL}/${id}/`, data);
};

export const deleteExpense = (id) => {
  return axios.delete(`${BASE_URL}/${id}/`);
};

export const getSummary = (month, year) => {
  return axios.get(`${BASE_URL}/summary/`, { params: { month, year } });
};
