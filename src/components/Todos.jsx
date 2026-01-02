import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrashAlt } from '@fortawesome/free-solid-svg-icons';
import {useContext} from 'react';
import {TodoContext} from '../context/TodoContext';
import { TotalContext } from '../context/TotalContext';

function Todos() {

  const {todos,setTodos} = useContext(TodoContext);
  const {total,setTotal} = useContext(TotalContext);

  function onDelete(itemId) {
     const updatedTodos = todos.filter(item => item.id !== itemId);
     localStorage.setItem('todos', JSON.stringify(updatedTodos));
     setTodos(updatedTodos);
          todos.map(item=>{
            if(item.id === itemId && item.status === 'complete'){
            if(todos.length < total || total !== todos ){
                setTotal(total - 1);
            }
          }
       });
  } 

  function handleComplete(itemId){
       const updatedTodos = todos.map(item=>{
          if(item.id === itemId && item.status === 'pending'){
             setTotal(total + 1);
            return {...item,status: 'complete'};
             
          }
          return item;
       })
         localStorage.setItem('todos', JSON.stringify(updatedTodos));
         setTodos(updatedTodos);

    }
    
  return (
    <>
     {todos && todos.length > 0 ? (
       todos.map(item => (
          <div className="todo-item" key={item.id}>
            <div
              className="todo-text"
              onClick={() => handleComplete(item.id)}
              style={{ textDecoration: item.status === 'complete' ? 'line-through' : 'none', cursor: 'pointer'}}
            >
              {item.title}
            </div>
            <button className="delete-btn" onClick={()=>onDelete(item.id)}>
              <FontAwesomeIcon icon={faTrashAlt} />
            </button>
          </div>
        ))
      ) : (
        <h1 style={{display: 'flex',justifyContent: 'center'}}>Todos Not Found!</h1>
          
      )}
    </>
  );
   
}

export default Todos;
