import axios from 'axios';

const tareasApi = axios.create({
    baseURL: 'http://127.0.0.1:8000/tareas/api/v0/tareas/'
});

export const getAllTareas = () => tareasApi.get('/');
export const getTarea = (id) => tareasApi.get(`${id}/`);
export const createTarea = (tarea) => tareasApi.post('/', tarea);
export const deleteTarea = (id) => tareasApi.delete(`${id}/`);
export const actulizaTarea = (id, tarea) => tareasApi.put(`${id}/`, tarea);