import React, {useState} from "react";

function MyComponent(){

    const[tasks, setTasks] = useState([])
    const [newTask, setNewTask] = useState('')

    function handleInput(e){
        setNewTask(e.target.value)


    }
    function addTask(){
        if(newTask.trim() !== ''){
        setTasks(t=>([...t,newTask]))
        setNewTask('')
        }


    }
    function deleteTask(index){
        setTasks(tasks.filter((_,i)=>i!==index))


    }

    function moveTaskDown(index){
        if(index<tasks.length-1){
            const updateTask = [...tasks];
            [updateTask[index],updateTask[index+1]]=
            [updateTask[index+1],updateTask[index]]
            setTasks(updateTask);
        }

    }
    function moveTaskUp(index){
                if(index>0){
            const updateTask = [...tasks];
            [updateTask[index],updateTask[index-1]]=
            [updateTask[index-1],updateTask[index]]
            setTasks(updateTask);
        }

    }



   
    

    return(<div>
        <h2>TO Do List</h2>
        <input onChange={handleInput} type="text" value={newTask} placeholder="Enter a Task"/>
        <button onClick={addTask} className="add-button">Add</button>
        <div>
            <ol>
                {tasks.map((task,index)=>(
                    <li key={index}>
                        <span className="text">{task}</span>
                        <button onClick={()=>deleteTask(index)}>Delete</button>
                        <button onClick={()=>moveTaskUp(index)}>UP</button>
                        <button onClick={()=>moveTaskDown(index)}>Down</button>
                    
                    </li>
                ))}
            </ol>
        </div>
    </div>)
        
}
export default MyComponent