import React ,{useState} from "react";
function To_do_list(){
    const [tasks, setTasks] = useState([]);
    const [newtask, setNewTask] = useState("");

    function handlenputChange(event){
        setNewTask(event.target.value);
        
    }
    function AddTask(event){
        event.preventDefault();
        if(newtask.trim() === ""){
            return;
        }
        setTasks([...tasks, newtask.trim()]);
        setNewTask("");


    }
    function removeTask(index){
        setTasks(tasks.filter((_, i) => i !== index));

    }
    function tomovetaskup(index){
        if(index === 0){
            return;
        }
        const updatedTasks = [...tasks];
        [updatedTasks[index], updatedTasks[index - 1]] = [updatedTasks[index - 1], updatedTasks[index]];
        setTasks(updatedTasks);


    }
    function tomovetaskdown(index){
        if(index === tasks.length - 1){
            return;
        }
        const updatedTasks = [...tasks];
        [updatedTasks[index], updatedTasks[index + 1]] = [updatedTasks[index + 1], updatedTasks[index]];
        setTasks(updatedTasks);


    }

    return(
        <div className="todo-shell">
            <section className="todo-card">
            <header className="todo-header">
            <p className="todo-kicker">Daily Flow</p>
            <h1>To Do List</h1>
            <p className="todo-subtitle">Plan your day and keep momentum.</p>
            </header>

            <div className="todo-entry-row">
                <input
                 className="todo-input"
                 type="text"
                 value={newtask}
                 onChange={handlenputChange}
                 placeholder="Enter a new task"
                />
                <button className="todo-add-btn" onClick={AddTask}>Add Task</button>
            </div>

            <div className="todo-list-wrap">
                <ol className="todo-list">
                    {tasks.map((task, index) => (
                        <li className="todo-item" key={index}>
                            <span className="todo-task-text">{task}</span>
                            <div className="todo-actions">
                            <button className="todo-btn todo-btn-remove" onClick={() => removeTask(index)}>Remove</button>
                            <button className="todo-btn todo-btn-up" onClick={() => tomovetaskup(index)}>Move Up</button>
                            <button className="todo-btn todo-btn-down" onClick={() => tomovetaskdown(index)}>Move Down</button>
                            </div>
                        </li>
                    ))}

                </ol>
            </div>
            </section>
        </div>
    );

}
export default To_do_list;