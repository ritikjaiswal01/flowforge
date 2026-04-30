import { createContext, useContext, useMemo, useState } from "react";
import { api } from "../services/api";

const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchProjects = async () => {
    const { data } = await api.get("/projects");
    setProjects(data);
    return data;
  };

  const fetchTasks = async (filters = {}) => {
    const params = Object.fromEntries(Object.entries(filters).filter(([, value]) => value));
    const { data } = await api.get("/tasks", { params });
    setTasks(data);
    return data;
  };

  const bootstrap = async () => {
    setLoading(true);
    try {
      await Promise.all([fetchProjects(), fetchTasks()]);
    } finally {
      setLoading(false);
    }
  };

  const createProject = async (payload) => {
    const { data } = await api.post("/projects", payload);
    setProjects((current) => [data, ...current]);
    return data;
  };

  const createTask = async (payload) => {
    const { data } = await api.post("/tasks", payload);
    setTasks((current) => [data, ...current]);
    return data;
  };

  const updateTask = async (id, payload) => {
    const { data } = await api.put(`/tasks/${id}`, payload);
    setTasks((current) => current.map((task) => (task._id === id ? data : task)));
    return data;
  };

  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`);
    setTasks((current) => current.filter((task) => task._id !== id));
  };

  const value = useMemo(
    () => ({
      projects,
      tasks,
      loading,
      bootstrap,
      fetchProjects,
      fetchTasks,
      createProject,
      createTask,
      updateTask,
      deleteTask
    }),
    [projects, tasks, loading]
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useData = () => useContext(DataContext);
