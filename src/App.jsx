import React, { useState, useEffect } from 'react';
import axios from 'axios'; 
import TodoItem from './components/TodoItem'; 
import './App.css'; 

const API_URL = 'https://minha-todolist-api.onrender.com';

function App() {
  
  const [tasks, setTasks] = useState([]);
  const [newTaskText, setNewTaskText] = useState(""); 

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await axios.get(`${API_URL}/tarefas`);
        setTasks(response.data);
      } catch (error) {
        console.error('Erro ao buscar tarefas:', error);
      }
    };

    fetchTasks(); 
  }, []); 

  
  const handleAddTask = async () => {
    if (newTaskText.trim() === "") return; 
    
    try {

      const response = await axios.post(`${API_URL}/tarefas`, { 
        text: newTaskText 
      });
      setTasks([response.data, ...tasks]);
      setNewTaskText("");
    } catch (error) {
      console.error('Erro ao adicionar tarefa:', error);
    }
  };

  const handleToggleComplete = async (id) => {
    try {
      await axios.put(`${API_URL}/tarefas/${id}`);
      setTasks(tasks.map(task => {
        if (task.id === id) {
          return { ...task, completed: !task.completed };
        }
        return task;
      }));
    } catch (error) {
      console.error('Erro ao atualizar tarefa:', error);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/tarefas/${id}`);
      setTasks(tasks.filter(task => task.id !== id));
    } catch (error) {
      console.error('Erro ao deletar tarefa:', error);
    }
  };

  return (
    <div className="app">
      <h1>Minha Lista de Tarefas (Full-Stack)</h1>
      
      <div className="todo-form">
        <input 
          type="text" 
          placeholder="Adicionar nova tarefa..." 
          value={newTaskText} 
          onChange={(e) => setNewTaskText(e.target.value)} 
        />
        <button onClick={handleAddTask}>Adicionar</button>
      </div>

      <div className="todo-list">
        {tasks.map((task) => (
          <TodoItem 
            key={task.id}              
            task={task}               
            onToggleComplete={handleToggleComplete} 
            onDelete={handleDeleteTask}    
          />
        ))}
      </div>
    </div>
  );
}

export default App;