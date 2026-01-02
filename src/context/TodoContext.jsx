import { createContext,useState,useEffect } from "react";
import {useContext} from 'react'
import {TotalContext} from '../context/TotalContext'

export const TodoContext = createContext(null);

export function TodoProvider(props){
     const [todos, setTodos] = useState([]);
     const {setTotal} = useContext(TotalContext);

    useEffect(() => {
      const storage = JSON.parse(localStorage.getItem('todos')) || [];
      setTodos(storage);
      const completedCount = storage.filter(t => t.status === 'complete').length;
      setTotal(completedCount);
  }, [])

      return(
        <TodoContext.Provider value={{todos:todos,setTodos:setTodos}}>
           {props.children}
        </TodoContext.Provider>
      );
}