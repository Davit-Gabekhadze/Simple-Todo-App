import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';
import {useState,useEffect} from 'react';
import { useContext } from 'react';
import {TodoContext} from '../context/TodoContext';

function AddTodo(){
    const {todos,setTodos} = useContext(TodoContext);
    const [input,setInput] = useState("");

    function handleAddTodo(){
        if (input !== "") {
              const data = [
             ...todos, 
             { id: Date.now(), title: input, status: "pending" }
             ];

              setTodos(data); 
              localStorage.setItem('todos', JSON.stringify(data));
              setInput("");
       }
    }

    return(
            <div className="input-container">
                <input type="text" onChange={(e)=>setInput(e.target.value)}  value={input} placeholder="Add a new todo..." />
                <button className="add-btn" onClick={handleAddTodo}>
                <FontAwesomeIcon icon={faPlus} /> Add Todo
                </button>
            </div>   
    )
}

export default AddTodo