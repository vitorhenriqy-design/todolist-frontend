import React from 'react';

function TodoItem({ task, onToggleComplete, onDelete }) {
  
  const taskStyle = {
    textDecoration: task.completed ? 'line-through' : 'none',
    color: task.completed ? '#888' : '#fff', 
  };

  return (
    <div className="todo-item">
      <p 
        style={taskStyle} 
        onClick={() => onToggleComplete(task.id)}
      >
        {task.text}
      </p>
      
      <button 
        className="delete-btn"
        onClick={() => onDelete(task.id)}
      >
        Deletar
      </button>
    </div>
  );
}

export default TodoItem;