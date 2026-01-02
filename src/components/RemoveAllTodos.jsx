import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrashAlt } from '@fortawesome/free-solid-svg-icons';
import { useContext } from 'react';
import {TodoContext} from '../context/TodoContext';
import { TotalContext } from '../context/TotalContext';

function RemoveAllTodos() {

  const {setTodos} = useContext(TodoContext);
  const {setTotal} = useContext(TotalContext);

  function DeleteAll(){
      localStorage.removeItem('todos');
      setTodos([]);
      setTotal(0);
  }

  return (
    <div className="actions-container">
      <button className="remove-all-btn" onClick={DeleteAll}>
      <FontAwesomeIcon icon={faTrashAlt} /> Remove All Todos
      </button>
    </div>
  );
}

export default RemoveAllTodos;
