import { useEffect,useContext } from 'react';
import {TodoContext} from '../context/TodoContext';
import {TotalContext} from '../context/TotalContext';

function Stats(){
    const {todos} = useContext(TodoContext);
    const {total} = useContext(TotalContext);
    
    return(
      <div className="todo-stats">
         <div className="stat">
            <div className="stat-value">{todos.length}</div>
            <div className="stat-label">Total Tasks</div>
        </div>
        <div className="stat">
            <div className="stat-value">{total}</div>
            <div className="stat-label">Completed</div>
        </div>
     </div>
    )
}

export default Stats