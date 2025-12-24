import { useState } from "react";

const ToDoComponent = () => {

    const [tasks, setTasks] = useState([
        { text: "Task1", complete: false },
        { text: "Task1", complete: false },
        { text: "Task1", complete: false },
        { text: "Task1", complete: false },
        { text: "Task1", complete: false }
    ]);

    const [newTask, setNewTask] = useState("");

    function handleInputChange(event) {
        setNewTask(event.target.value);
    }

    function addTask() {
        if (newTask.trim() !== ""){
            setTasks([...tasks, {text: newTask, complete: false}]);
            setNewTask("");
        }
        setNewTask("");
    }

    function doneTask(index) {
        const updateTasks = tasks.map((task, i) => {
            if(i === index){
                return {...task, complete: !task.complete}
            }
            return task
        })
        setTasks(updateTasks);
    }
    
    function deleteTask(index){
        const newTaskList = tasks.filter((e, i) => i !== index);
        setTasks(newTaskList);
    }

    return (
        <div style={{ height: "85vh" }} className="container m-5 p-5 d-flex flex-column justify-content-center align-items-center">
            <h1 className="text-light">ToDo List</h1>
            <div className="add-task-box m-5">
                <input
                    type="text"
                    placeholder="Enter your task...."
                    value={newTask}
                    onChange={handleInputChange}
                />
                <button onClick={ addTask } className="add-btn">Add Task</button>
            </div>

            <ol className="all-task p-5">
                {tasks.map((task, index) => {
                    return (
                        <li key={index}>
                            <span className="d-flex justify-content-between">
                                <span style={{
                                    textDecoration: task.complete ? "line-through" : "none",
                                    opacity: task.complete ? 0.6 : 1
                                }}>
                                    {task.text}
                                </span>

                                <div className="task-options">
                                    <i id="done" onClick={ () => doneTask(index) } className="fa-solid fa-check px-4"></i>
                                    <i id="delete" onClick={ () => deleteTask(index) } className="fa-solid fa-trash px-4"></i>
                                </div>
                            </span><hr />
                        </li>
                    )
                })}
            </ol>
        </div>
    )
}


export default ToDoComponent;