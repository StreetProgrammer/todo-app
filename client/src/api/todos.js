// src/api/axiosInstance.js (or similar)
import axios from './axios';

export const getTodos = () => {
  return axios
    .get(`/api/todos`)
    .then((response) => response.data);
};

export const addTodo = (todo) => {
  return axios
    .post(`/api/todos`, todo)
    .then((response) => response.data);
};

export const updateTodo = (todo) => {
  return axios
    .put(`/api/todos/${todo._id}`, todo)
    .then((response) => response.data);
};


export const updateStatus = (todo) => {
  return axios
    .patch(`/api/todos/${todo._id}/done`)
    .then((response) => response.data);
};

export const deleteTodo = (todo) => {
  return axios
    .delete(`/api/todos/${todo._id}`)
    .then((response) => response.data);
};

