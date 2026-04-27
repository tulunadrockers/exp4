import React, { useState } from 'react'; 
import './App.css'; 
 
function ToDoFunction() { 
  // State to hold the list of tasks 
  const [tasks, setTasks] = useState([ ]); 
  // State to hold the current input value for adding new tasks 
  const [newTask, setNewTask] = useState(''); 
  const handleChange = (event) => setNewTask(event.target.value); 
  
  const addTask = () =>{  
    if (newTask.trim() === '') return;  
    const task = { 
      id: Date.now(), 
      text: newTask, 
      completed: false, 
       } 
      setTasks([...tasks, task]); // Add the new task to the list 
      setNewTask(''); // Clear the input field 
    } 
 
  const toggleCompletion = (taskId) =>  
        setTasks( 
        tasks.map(  task => task.id === taskId ? { ...task, completed: !task.completed } : task ) 
                ) 
     
  const deleteTask = (taskId) =>  
    setTasks(tasks.filter( task => task.id !== taskId)) 
   
   return ( 
    <div className="todo-container"> 
        <h1>To-Do List</h1> 
         <div> 
         <input 
          type="text" 
          value={newTask}  
          onChange={handleChange} 
          placeholder="Add a new task" 
        /> 
        <button onClick={addTask}>Add Task</button> 
       </div> 
 
        <ul> 
        { 
          tasks.map( task => (     
           <li > 
            <span 
            style={{ textDecoration: task.completed ? 'line-through' : 'none'}} 
            onClick={() => toggleCompletion(task.id)} 
            > 
                  {task.text} 
            </span> 
            <button onClick={() => deleteTask(task.id)}> Delete </button> 
           </li> 
          ) ) 
        } 
      </ul>  
    </div> 
  ) 
} 
 
function App() { 
  return ( 
    <div className="App"> 
      <ToDoFunction /> 
    </div> 
  ); 
} 
 
export default App;
